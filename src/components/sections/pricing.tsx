"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Check, Info, Sparkles } from "lucide-react";
import { pricingPackages } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";

function PricingCard({
  tier,
  idx,
  offerActive,
}: {
  tier: (typeof pricingPackages)[number];
  idx: number;
  offerActive: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView  = useInView(cardRef, { once: true, margin: "-60px" });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    card.style.setProperty("--mouse-y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <Reveal delay={idx * 0.1} className="h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className={cn(
          "spotlight-card relative flex h-full flex-col overflow-hidden rounded-2xl border p-7 transition-all duration-300 sm:p-8",
          tier.featured
            ? "border-gold/50 bg-gradient-to-b from-[#1d1a0f] via-surface to-surface shadow-[0_0_80px_-24px_rgba(212,175,106,0.4)]"
            : "border-line bg-surface hover:border-gold/20 hover:-translate-y-0.5"
        )}
      >
        {/* Featured shimmer line */}
        {tier.featured && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 size-56 rounded-full bg-gold/12 blur-3xl"
            />
          </>
        )}

        {/* Header */}
        <div className="flex min-h-[26px] items-center justify-between gap-2">
          <span className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
            0{idx + 1} · {tier.name}
          </span>
          {tier.badge && offerActive ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-gold-light uppercase">
              <Sparkles className="size-3 text-gold" />
              {tier.badge}
            </span>
          ) : null}
        </div>

        {/* Price */}
        <div className="mt-6">
          <p className={cn("text-4xl font-semibold tracking-[-0.04em]", tier.featured ? "text-gold-light" : "text-ink")}>
            {tier.priceLabel}
          </p>
          <p className="mt-1.5 font-mono text-[11px] text-ink-muted">{tier.priceNote}</p>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-ink-secondary">{tier.summary}</p>

        {/* Deliverables */}
        <div className="mt-7 border-t border-line pt-6">
          <p className="font-mono text-[10px] tracking-[0.14em] text-gold uppercase">Included</p>
          <ul className="mt-4 space-y-3">
            {tier.deliverables.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-start gap-2.5 text-sm text-ink-secondary"
              >
                <span className={cn(
                  "mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full",
                  tier.featured ? "bg-gold/20 text-gold" : "bg-line text-gold"
                )}>
                  <Check className="size-2.5" />
                </span>
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Exclusions */}
        {tier.exclusions && tier.exclusions.length > 0 ? (
          <div className="mt-6 rounded-xl border border-line bg-elevated/60 p-4">
            <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
              <Info className="size-3.5 text-gold-dim" />
              Not included
            </p>
            <ul className="mt-2.5 space-y-1.5">
              {tier.exclusions.map((item) => (
                <li key={item} className="text-xs leading-relaxed text-ink-muted">
                  · {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* CTA */}
        <div className="mt-auto pt-8">
          <Link
            href={tier.featured && offerActive ? "/new-year-offer" : tier.ctaHref}
            className={cn(
              buttonVariants({ variant: tier.featured ? "gold" : "outline", size: "lg" }),
              "w-full",
              tier.featured && "shimmer-btn"
            )}
          >
            {tier.featured && offerActive ? "View Offer Details" : tier.ctaLabel}
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}

export function Pricing({ offerActive = true }: { offerActive?: boolean }) {
  return (
    <Section id="pricing">
      <SectionHeading
        index="05"
        label="Pricing"
        title={
          <>
            Clear scope.{" "}
            <em className="font-serif font-medium italic text-gold-light">
              Transparent value.
            </em>
          </>
        }
        description="Straightforward packages with upfront deliverables and clearly stated exclusions."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {pricingPackages.map((tier, idx) => (
          <PricingCard key={tier.id} tier={tier} idx={idx} offerActive={offerActive} />
        ))}
      </div>

      <p className="mt-8 text-center text-xs leading-relaxed text-ink-muted">
        All quotations confirmed in writing before work begins. Domain, hosting, paid APIs, and
        premium third-party services billed separately unless explicitly agreed.
      </p>
    </Section>
  );
}
