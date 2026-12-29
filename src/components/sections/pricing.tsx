import Link from "next/link";
import { ArrowUpRight, Check, Info } from "lucide-react";
import { pricingPackages } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";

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
        description="Straightforward packages with upfront deliverables and clearly stated exclusions—no surprise costs."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {pricingPackages.map((tier, idx) => (
          <Reveal key={tier.id} delay={idx * 0.08} className="h-full">
            <div
              className={cn(
                "relative flex h-full flex-col rounded-xl border p-7 transition-colors duration-300 sm:p-8",
                tier.featured
                  ? "border-gold/55 bg-gradient-to-b from-[#1a1711] via-surface to-surface shadow-[0_0_60px_-24px_rgba(212,175,106,0.35)]"
                  : "border-line bg-surface hover:border-line-strong"
              )}
            >
              {tier.featured ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent"
                />
              ) : null}

              <div className="flex min-h-[26px] items-center justify-between gap-2">
                <span className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
                  0{idx + 1} · {tier.name}
                </span>
                {tier.badge && offerActive ? (
                  <span className="rounded-full border border-gold/40 bg-gold-soft px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-gold-light uppercase">
                    {tier.badge}
                  </span>
                ) : null}
              </div>

              <div className="mt-6">
                <p
                  className={cn(
                    "text-4xl font-semibold tracking-[-0.04em]",
                    tier.featured ? "text-gold-light" : "text-ink"
                  )}
                >
                  {tier.priceLabel}
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-ink-muted">
                  {tier.priceNote}
                </p>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-ink-secondary">
                {tier.summary}
              </p>

              <div className="mt-7 border-t border-line pt-6">
                <p className="font-mono text-[10px] tracking-[0.14em] text-gold uppercase">
                  Included
                </p>
                <ul className="mt-4 space-y-3">
                  {tier.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink-secondary"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {tier.exclusions && tier.exclusions.length > 0 ? (
                <div className="mt-6 rounded-lg border border-line bg-elevated/70 p-4">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                    <Info className="size-3.5 text-gold-dim" />
                    Not included (quoted separately)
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

              <div className="mt-auto pt-8">
                <Link
                  href={tier.featured && offerActive ? "/new-year-offer" : tier.ctaHref}
                  className={cn(
                    buttonVariants({
                      variant: tier.featured ? "gold" : "outline",
                      size: "lg",
                    }),
                    "w-full"
                  )}
                >
                  {tier.featured && offerActive ? "View Offer Details" : tier.ctaLabel}
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="mt-8 text-center text-xs leading-relaxed text-ink-muted">
        All custom quotations are confirmed in writing before work begins. Domain
        registration, hosting fees, paid APIs, and premium third-party services
        are billed separately unless explicitly agreed otherwise.
      </p>
    </Section>
  );
}
