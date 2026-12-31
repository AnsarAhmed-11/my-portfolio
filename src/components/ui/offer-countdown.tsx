"use client";

import { useEffect, useReducer, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function calcTimeLeft(endDate: Date): TimeLeft {
  const diff = endDate.getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    expired: false,
  };
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

// --- Single animated digit tile ---
function DigitTile({
  value,
  label,
  size = "default",
}: {
  value: number;
  label: string;
  size?: "default" | "large";
}) {
  const prefersReduced = useReducedMotion();
  const prevRef = useRef<number>(value);
  const changed = prevRef.current !== value;
  if (changed) prevRef.current = value;

  const tileBase =
    size === "large"
      ? "relative flex flex-col items-center gap-2"
      : "relative flex flex-col items-center gap-1";

  const numberClass =
    size === "large"
      ? "relative overflow-hidden rounded-xl border border-gold/30 bg-gradient-to-b from-[#1f1c14] to-[#161410] px-5 py-4 font-mono text-5xl font-semibold tabular-nums text-gold-light shadow-[0_0_28px_rgba(212,175,106,0.12)] sm:px-7 sm:py-5 sm:text-6xl"
      : "relative overflow-hidden rounded-lg border border-gold/25 bg-gradient-to-b from-[#1a1711] to-[#111010] px-3 py-2 font-mono text-2xl font-semibold tabular-nums text-gold-light shadow-[0_0_16px_rgba(212,175,106,0.08)] sm:px-4";

  const labelClass =
    size === "large"
      ? "font-mono text-[11px] tracking-[0.18em] text-ink-muted uppercase"
      : "font-mono text-[9px] tracking-[0.16em] text-ink-muted uppercase";

  return (
    <div className={tileBase}>
      <div className={numberClass} aria-label={`${value} ${label}`}>
        {/* Shimmer top line */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
        />
        {/* Flip animation on change */}
        {!prefersReduced && changed ? (
          <motion.span
            key={value}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="block leading-none"
          >
            {pad(value)}
          </motion.span>
        ) : (
          <span className="block leading-none">{pad(value)}</span>
        )}
        {/* Fold divider */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-black/40"
        />
      </div>
      <span className={labelClass}>{label}</span>
    </div>
  );
}

// --- Separator dot ---
function Sep({ large = false }: { large?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`mb-5 select-none font-mono font-bold text-gold/60 ${large ? "text-3xl" : "text-xl"}`}
    >
      :
    </span>
  );
}

// --- Main exported component ---
export function OfferCountdown({
  endDate,
  size = "default",
  onExpire,
}: {
  endDate: Date;
  size?: "default" | "large";
  onExpire?: () => void;
}) {
  // useReducer to force re-render every tick without stale closures
  const [tick, forceUpdate] = useReducer((x: number) => x + 1, 0);
  const calledExpire = useRef(false);

  useEffect(() => {
    const id = setInterval(() => forceUpdate(), 1000);
    return () => clearInterval(id);
  }, []);

  const tl = calcTimeLeft(endDate);

  useEffect(() => {
    if (tl.expired && !calledExpire.current) {
      calledExpire.current = true;
      onExpire?.();
    }
  }, [tl.expired, onExpire]);

  // Silence unused-variable lint from tick in JSX
  void tick;

  if (tl.expired) return null;

  return (
    <div
      role="timer"
      aria-live="off"
      aria-label="Offer countdown timer"
      className="flex items-end gap-2 sm:gap-3"
    >
      <DigitTile value={tl.days} label="Days" size={size} />
      <Sep large={size === "large"} />
      <DigitTile value={tl.hours} label="Hours" size={size} />
      <Sep large={size === "large"} />
      <DigitTile value={tl.minutes} label="Mins" size={size} />
      <Sep large={size === "large"} />
      <DigitTile value={tl.seconds} label="Secs" size={size} />
    </div>
  );
}
