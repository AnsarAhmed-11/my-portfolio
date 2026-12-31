"use client";

import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { formatINR } from "@/lib/site-config";
import { OfferCountdown } from "@/components/ui/offer-countdown";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface OfferBannerProps {
  offerPrice: number;
  offerLabel: string;
  offerEndDate: string;
}

export function OfferBanner({
  offerPrice,
  offerLabel,
  offerEndDate,
}: OfferBannerProps) {
  const prefersReduced = useReducedMotion();
  const endDate = new Date(offerEndDate);
  const validEnd = !Number.isNaN(endDate.getTime());

  return (
    <section
      aria-label="New Year special offer"
      className="relative overflow-hidden border-b border-gold/20 bg-gradient-to-br from-[#161310] via-[#0f0e0c] to-[#13110e]"
    >
      {/* Ambient glow — top-left */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full blur-[80px]"
        style={{ background: "radial-gradient(circle, rgba(212,175,106,0.09), transparent 70%)" }}
      />
      {/* Ambient glow — bottom-right */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full blur-[64px]"
        style={{ background: "radial-gradient(circle, rgba(212,175,106,0.06), transparent 70%)" }}
      />

      {/* Shimmer top line */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent"
      />
      {/* Shimmer bottom line */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent"
      />

      <div className="relative mx-auto flex max-w-[1240px] flex-col items-center gap-8 px-5 py-14 text-center sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        {/* Badge */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -10 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 font-mono text-[11px] tracking-[0.18em] text-gold-light uppercase">
            <Sparkles className="size-3.5 animate-pulse text-gold" />
            {offerLabel}
          </span>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-3"
        >
          <h2 className="text-3xl font-semibold leading-[1.05] tracking-[-0.04em] text-ink sm:text-4xl lg:text-[3rem]">
            Your portfolio website,{" "}
            <em className="font-serif font-medium italic text-gold-gradient">
              starting at {formatINR(offerPrice)}.
            </em>
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Responsive, SEO-ready, and built to convert — delivered in 3–5 working days.
            Limited slots available for this introductory campaign.
          </p>
        </motion.div>

        {/* Countdown */}
        {validEnd ? (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-3"
          >
            <p className="font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase">
              Offer ends in
            </p>
            <OfferCountdown endDate={endDate} size="default" />
          </motion.div>
        ) : null}

        {/* CTA row */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-3 sm:flex-row"
        >
          <Link
            href="/new-year-offer"
            className={cn(
              buttonVariants({ variant: "gold", size: "lg" }),
              "px-8"
            )}
          >
            Claim This Offer
            <ArrowUpRight className="size-4" />
          </Link>
          <Link
            href="#contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" })
            )}
          >
            Request a Custom Quote
          </Link>
        </motion.div>

        {/* Fine print */}
        <p className="font-mono text-[10px] tracking-[0.12em] text-ink-muted/70">
          One-page portfolio · Excludes domain, hosting &amp; backend features ·{" "}
          <Link href="/new-year-offer#offer-faq" className="underline underline-offset-4 hover:text-gold-light transition-colors">
            See full scope
          </Link>
        </p>
      </div>
    </section>
  );
}
