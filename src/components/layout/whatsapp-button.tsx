"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import {
  buildWhatsAppUrl,
  sanitizePhoneNumber,
  type WhatsAppPreset,
} from "@/lib/site-config";

const PRESETS: Array<{ key: WhatsAppPreset; label: string; hint: string }> = [
  { key: "general", label: "General Enquiry", hint: "Start a quick conversation" },
  {
    key: "portfolio",
    label: "Portfolio Package",
    hint: "Starter Portfolio from ₹1,999",
  },
  {
    key: "business",
    label: "Business Website",
    hint: "Request a custom quotation",
  },
  {
    key: "ecommerce",
    label: "E-commerce Website",
    hint: "Storefront & catalog setup",
  },
];

export function WhatsAppButton({
  phoneNumber,
}: {
  phoneNumber?: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const normalized = sanitizePhoneNumber(phoneNumber ?? "");
  const hasValidNumber = normalized.length >= 10;

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  if (!hasValidNumber) return null;

  return (
    <div
      ref={containerRef}
      className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6"
    >
      <AnimatePresence>
        {open ? (
          <motion.div
            id="whatsapp-menu"
            role="dialog"
            aria-label="Choose a WhatsApp enquiry topic"
            initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.96 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-[290px] overflow-hidden rounded-xl border border-line-strong bg-surface shadow-2xl"
          >
            <div className="border-b border-line bg-elevated px-4 py-3.5">
              <p className="font-mono text-[10px] tracking-[0.14em] text-gold uppercase">
                WhatsApp Direct
              </p>
              <p className="mt-1 text-sm font-medium text-ink">
                Choose a prefilled message
              </p>
            </div>

            <div className="divide-y divide-line">
              {PRESETS.map((preset) => {
                const url = buildWhatsAppUrl(preset.key, normalized);
                if (!url) return null;
                return (
                  <a
                    key={preset.key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-surface-hover"
                  >
                    <div>
                      <p className="text-sm font-medium text-ink transition-colors group-hover:text-gold-light">
                        {preset.label}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {preset.hint}
                      </p>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-gold" />
                  </a>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="whatsapp-menu"
        aria-label={open ? "Close WhatsApp chat options" : "Open WhatsApp chat options"}
        className="group inline-flex h-13 items-center gap-2.5 rounded-full border border-gold/50 bg-[#141310] px-4 text-sm font-semibold text-gold-light shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition-all duration-200 hover:border-gold hover:bg-gold hover:text-[#0f0e0b]"
      >
        {open ? (
          <X className="size-5" />
        ) : (
          <MessageCircle className="size-5 text-gold transition-colors group-hover:text-[#0f0e0b]" />
        )}
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
