"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AdminLoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok) {
        setError(data?.error ?? "Unable to sign in.");
        return;
      }

      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0b0b0c] px-4 py-12 text-[#f3efe8]">
      <div className="w-full max-w-md rounded-xl border border-line bg-surface p-8 shadow-2xl">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg border border-gold/30 bg-gold-soft text-gold">
            <Lock className="size-5" />
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-gold uppercase">
              Ahmed Developers
            </p>
            <h1 className="text-xl font-semibold tracking-tight text-ink">
              Admin Dashboard
            </h1>
          </div>
        </div>

        <p className="mb-6 text-sm text-ink-muted">
          Sign in to view client applications, update project statuses, and
          manage email notifications.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-medium tracking-wide text-ink-secondary uppercase"
            >
              Admin Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoFocus
                placeholder="Enter admin password"
                className="h-11 w-full rounded-md border border-line-strong bg-elevated px-3.5 pr-10 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-ink-muted hover:text-ink"
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-md border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs text-red-300"
            >
              {error}
            </div>
          )}

          <Button
            type="submit"
            variant="gold"
            size="lg"
            disabled={loading || !password}
            className="w-full"
          >
            {loading ? "Signing in..." : "Sign In to Dashboard"}
          </Button>
        </form>

        <div className="mt-6 border-t border-line pt-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-ink-muted transition-colors hover:text-gold-light"
          >
            <ArrowLeft className="size-3.5" />
            Back to Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
