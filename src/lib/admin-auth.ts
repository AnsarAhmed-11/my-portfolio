import crypto from "node:crypto";
import { cookies } from "next/headers";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { RevokedSession } from "@/models";

export const ADMIN_COOKIE_NAME = "ahmed_admin_session";
export const ADMIN_SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

interface AdminSessionPayload {
  role: "admin";
  jti: string;
  iat: number;
  exp: number;
}

let warnedMissingSessionSecret = false;

export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim());
}

export function isSessionSecretConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.trim()
  );
}

function getSessionSecret(): string {
  const explicit = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicit) return explicit;

  if (!warnedMissingSessionSecret) {
    warnedMissingSessionSecret = true;
    console.warn(
      "[admin-auth] ADMIN_SESSION_SECRET is not set. Set a dedicated random secret in your environment variables."
    );
  }

  const password = process.env.ADMIN_PASSWORD?.trim() ?? "";
  return crypto
    .createHmac("sha256", "ahmed-dev-fallback-session-key")
    .update(password)
    .digest("hex");
}

export function verifyAdminPassword(candidate: string): boolean {
  const expected = process.env.ADMIN_PASSWORD?.trim();
  if (!expected || !candidate) return false;

  const candidateDigest = crypto.createHash("sha256").update(candidate).digest();
  const expectedDigest = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(candidateDigest, expectedDigest);
}

export function createAdminSessionToken(): string {
  const now = Date.now();
  const payload = Buffer.from(
    JSON.stringify({
      role: "admin",
      jti: crypto.randomUUID(),
      iat: now,
      exp: now + ADMIN_SESSION_TTL_SECONDS * 1000,
    } satisfies AdminSessionPayload),
    "utf8"
  ).toString("base64url");

  const signature = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  return `${payload}.${signature}`;
}

export function parseAndVerifyAdminSessionToken(
  token: string | undefined
): AdminSessionPayload | null {
  if (!isAdminConfigured() || !token) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payload, signature] = parts;
  if (!payload || !signature) return null;

  const expectedSignature = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(signature, "utf8");
  const expectedBuf = Buffer.from(expectedSignature, "utf8");
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as Partial<AdminSessionPayload>;
    if (
      parsed.role === "admin" &&
      typeof parsed.jti === "string" &&
      parsed.jti.length > 0 &&
      typeof parsed.exp === "number" &&
      parsed.exp > Date.now()
    ) {
      return {
        role: "admin",
        jti: parsed.jti,
        iat: typeof parsed.iat === "number" ? parsed.iat : 0,
        exp: parsed.exp,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  return parseAndVerifyAdminSessionToken(token) !== null;
}

async function isSessionRevoked(jti: string): Promise<boolean> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (upstashUrl && upstashToken) {
    try {
      const res = await fetch(
        `${upstashUrl.replace(/\/+$/, "")}/get/${encodeURIComponent(`revoked:admin:${jti}`)}`,
        {
          headers: { Authorization: `Bearer ${upstashToken}` },
          cache: "no-store",
        }
      );
      if (res.ok) {
        const data = (await res.json()) as { result?: unknown };
        if (data.result !== null && data.result !== undefined) {
          return true;
        }
      }
    } catch {
      // Fall through to MongoDB check if Redis is temporarily unreachable
    }
  }

  if (isDatabaseConfigured()) {
    try {
      await connectToDatabase();
      const exists = await RevokedSession.exists({ jti });
      if (exists) return true;
    } catch {
      // Do not lock out admin if DB is temporarily unreachable;
      // AdminPage / API routes surface DB status separately.
    }
  }

  return false;
}

export async function revokeAdminSession(
  token: string | undefined
): Promise<void> {
  const payload = parseAndVerifyAdminSessionToken(token);
  if (!payload) return;

  const remainingMs = Math.max(1000, payload.exp - Date.now());
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (upstashUrl && upstashToken) {
    try {
      await fetch(`${upstashUrl.replace(/\/+$/, "")}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${upstashToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["SET", `revoked:admin:${payload.jti}`, "1", "PX", remainingMs],
        ]),
        cache: "no-store",
      });
    } catch (error) {
      console.warn("[admin-auth] Failed to revoke session in Redis:", error);
    }
  }

  if (isDatabaseConfigured()) {
    try {
      await connectToDatabase();
      await RevokedSession.updateOne(
        { jti: payload.jti },
        {
          $setOnInsert: {
            jti: payload.jti,
            expiresAt: new Date(payload.exp),
          },
        },
        { upsert: true }
      );
    } catch (error) {
      console.warn("[admin-auth] Failed to revoke session in MongoDB:", error);
    }
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  if (!isAdminConfigured()) return false;
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const payload = parseAndVerifyAdminSessionToken(token);
  if (!payload) return false;
  return !(await isSessionRevoked(payload.jti));
}
