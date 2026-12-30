interface RateLimitEntry {
  count: number;
  resetAt: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const store = new Map<string, RateLimitEntry>();
const MAX_STORE_SIZE = 5000;

function pruneExpired(now: number) {
  if (store.size < MAX_STORE_SIZE) return;
  for (const [key, entry] of store.entries()) {
    if (entry.resetAt <= now) {
      store.delete(key);
    }
  }
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

function checkInMemoryRateLimit(
  key: string,
  options: { limit: number; windowMs: number }
): RateLimitResult {
  const now = Date.now();
  pruneExpired(now);

  const existing = store.get(key);
  if (!existing || existing.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + options.windowMs });
    return {
      allowed: true,
      remaining: Math.max(0, options.limit - 1),
      retryAfterSeconds: Math.ceil(options.windowMs / 1000),
    };
  }

  if (existing.count >= options.limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  store.set(key, existing);
  return {
    allowed: true,
    remaining: Math.max(0, options.limit - existing.count),
    retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
  };
}

function getUpstashConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

export function isDistributedRateLimitConfigured(): boolean {
  return getUpstashConfig() !== null;
}

/**
 * Distributed sliding-window counter backed by Upstash Redis REST API when
 * `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are set, with
 * automatic fallback to an in-memory Map for local development.
 */
export async function checkRateLimit(
  key: string,
  options: { limit: number; windowMs: number }
): Promise<RateLimitResult> {
  const upstash = getUpstashConfig();
  if (!upstash) {
    return checkInMemoryRateLimit(key, options);
  }

  const redisKey = `rl:${key}`;
  try {
    const res = await fetch(`${upstash.url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${upstash.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", redisKey],
        ["PEXPIRE", redisKey, options.windowMs, "NX"],
        ["PTTL", redisKey],
      ]),
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`Upstash HTTP ${res.status}`);
    }

    const data = (await res.json()) as Array<{ result?: unknown; error?: string }>;
    const count = Number(data[0]?.result ?? 1);
    const pttl = Number(data[2]?.result ?? options.windowMs);
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((pttl > 0 ? pttl : options.windowMs) / 1000)
    );

    if (count > options.limit) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds,
      };
    }

    return {
      allowed: true,
      remaining: Math.max(0, options.limit - count),
      retryAfterSeconds,
    };
  } catch (error) {
    console.warn(
      "[rate-limit] Upstash Redis unavailable, falling back to in-memory:",
      error
    );
    return checkInMemoryRateLimit(key, options);
  }
}
