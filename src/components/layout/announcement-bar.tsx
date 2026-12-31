"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Sparkles, X } from "lucide-react";
import { formatINR } from "@/lib/site-config";

interface AnnouncementBarProps {
  active: boolean;
  offerPrice: number;
  label?: string;
  offerKey?: string;
  offerEndDate?: string;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function calcTimeLeft(endDate: Date) {
  const diff = endDate.getTime() - Date.now();
  if (diff <= 0) return null;
  const s = Math.floor(diff / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

function BarCountdown({ endDate }: { endDate: Date }) {
  const [, forceUpdate] = useReducer((x: number) => x + 1, 0);

  useEffect(() => {
    const id = setInterval(forceUpdate, 1000);
    return () => clearInterval(id);
  }, []);

  const tl = calcTimeLeft(endDate);
  if (!tl) return null;

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-gold-light">
      <Clock className="size-3 shrink-0 text-gold" aria-hidden="true" />
      <span aria-label={`${tl.days} days ${tl.hours} hours ${tl.minutes} minutes ${tl.seconds} seconds remaining`}>
        <span className="tabular-nums">{pad(tl.days)}</span>
        <span className="mx-0.5 opacity-60">d</span>
        <span className="tabular-nums">{pad(tl.hours)}</span>
        <span className="mx-0.5 opacity-60">h</span>
        <span className="tabular-nums">{pad(tl.minutes)}</span>
        <span className="mx-0.5 opacity-60">m</span>
        <span className="tabular-nums">{pad(tl.seconds)}</span>
        <span className="mx-0.5 opacity-60">s</span>
      </span>
    </span>
  );
}

export function AnnouncementBar({
  active,
  offerPrice,
  label = "New Year 2027 Special",
  offerKey = "ny2027",
  offerEndDate,
}: AnnouncementBarProps) {
  const storageKey = `ahmed_dev_banner_dismissed_${offerKey}`;
  const [dismissed, setDismissed] = useState(false);
  const endDateRef = useRef<Date | null>(
    offerEndDate ? new Date(offerEndDate) : null
  );

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(storageKey) === "1") {
        setDismissed(true);
      }
    } catch {
      // sessionStorage unavailable (private browsing restrictions)
    }
  }, [storageKey]);

  if (!active || dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      // ignore storage failure
    }
  };

  return (
    <div
      role="region"
      aria-label="Promotional announcement"
      className="relative z-50 border-b border-gold/30 bg-gradient-to-r from-[#14120d] via-[#201a0e] to-[#14120d] text-ink"
    >
      {/* Shimmer top accent */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
      />

      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-4 py-2.5 sm:px-8 lg:px-10">
        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs sm:text-[13px]">
          {/* Label */}
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-gold uppercase">
            <Sparkles className="size-3.5 shrink-0 animate-pulse" />
            {label}
          </span>

          <span className="hidden h-3 w-px bg-gold/30 sm:inline-block" aria-hidden="true" />

          {/* Price */}
          <span className="text-ink-secondary">
            Portfolio Website from{" "}
            <strong className="font-semibold text-gold-light">
              {formatINR(offerPrice)}
            </strong>
          </span>

          {/* Countdown — only when endDate is valid */}
          {endDateRef.current && !Number.isNaN(endDateRef.current.getTime()) ? (
            <>
              <span className="hidden h-3 w-px bg-gold/20 sm:inline-block" aria-hidden="true" />
              <BarCountdown endDate={endDateRef.current} />
            </>
          ) : null}

          {/* CTA */}
          <Link
            href="/new-year-offer"
            className="inline-flex items-center gap-1 font-semibold text-gold-light underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold"
          >
            View Offer
            <ArrowRight className="size-3" />
          </Link>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss announcement"
          className="inline-flex size-7 shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface hover:text-ink"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}
