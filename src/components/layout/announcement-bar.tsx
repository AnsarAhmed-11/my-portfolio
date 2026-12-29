"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { formatINR } from "@/lib/site-config";

interface AnnouncementBarProps {
  active: boolean;
  offerPrice: number;
  label?: string;
  offerKey?: string;
}

export function AnnouncementBar({
  active,
  offerPrice,
  label = "New Year 2027 Special",
  offerKey = "ny2027",
}: AnnouncementBarProps) {
  const storageKey = `ahmed_dev_banner_dismissed_${offerKey}`;
  const [dismissed, setDismissed] = useState(false);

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
      className="relative z-50 border-b border-gold/25 bg-gradient-to-r from-[#14120d] via-[#1d1810] to-[#14120d] text-ink"
    >
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-4 py-2.5 sm:px-8 lg:px-10">
        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs sm:text-[13px]">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-gold uppercase">
            <Sparkles className="size-3.5 shrink-0" />
            {label}
          </span>
          <span className="hidden h-3 w-px bg-gold/30 sm:inline-block" aria-hidden="true" />
          <span className="text-ink-secondary">
            Portfolio Website starting at{" "}
            <strong className="font-semibold text-gold-light">
              {formatINR(offerPrice)}
            </strong>
          </span>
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
