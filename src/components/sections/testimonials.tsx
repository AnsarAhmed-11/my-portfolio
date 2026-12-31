import Link from "next/link";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import type { TestimonialItem } from "@/data/portfolio";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

function StarRating({ rating }: { rating: number }) {
  const count = Math.min(5, Math.max(1, Math.round(rating)));
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="size-3.5 fill-gold text-gold" />
      ))}
    </div>
  );
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <blockquote className="spotlight-card relative w-80 shrink-0 overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:border-gold/30 hover:-translate-y-0.5 sm:w-96">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent"
      />
      <div className="flex items-start justify-between gap-3">
        <div className="grid size-9 place-items-center rounded-xl border border-gold/25 bg-gold/8 text-gold">
          <Quote className="size-4" />
        </div>
        {item.rating ? <StarRating rating={item.rating} /> : null}
      </div>
      <p className="mt-4 text-sm leading-[1.85] text-ink-secondary">
        &ldquo;{item.feedback}&rdquo;
      </p>
      <footer className="mt-5 border-t border-line pt-4">
        <p className="text-sm font-semibold text-ink">{item.clientName}</p>
        {item.designation || item.company ? (
          <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
            {[item.designation, item.company].filter(Boolean).join(" · ")}
          </p>
        ) : null}
      </footer>
    </blockquote>
  );
}

export function Testimonials({ items }: { items: TestimonialItem[] }) {
  return (
    <Section id="testimonials">
      <SectionHeading
        index="06"
        label="Client Feedback"
        title={
          <>
            Built on{" "}
            <em className="font-serif font-medium italic text-gold-light">
              verified trust.
            </em>
          </>
        }
        description="Only genuine, approved client feedback is published here — never fabricated quotes."
      />

      {items.length > 0 ? (
        <div className="relative overflow-hidden">
          {/* Edge fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent"
          />

          {/* Row 1 — left scroll */}
          <div className="flex gap-5 py-3">
            <div className="animate-marquee-slow flex shrink-0 items-stretch gap-5">
              {[...items, ...items].map((item, i) => (
                <TestimonialCard key={`a-${i}`} item={item} />
              ))}
            </div>
          </div>

          {/* Row 2 — right scroll (only if enough items) */}
          {items.length >= 2 ? (
            <div className="mt-5 flex gap-5 py-3">
              <div className="animate-marquee-reverse flex shrink-0 items-stretch gap-5">
                {[...items, ...items].map((item, i) => (
                  <TestimonialCard key={`b-${i}`} item={item} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-gold/20 bg-gradient-to-br from-[#1a1711] via-surface to-surface p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-gold/8 blur-3xl"
            />
            <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <p className="font-mono text-[11px] tracking-[0.14em] text-gold uppercase">
                  Verified Reviews Only
                </p>
                <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.02em] text-ink">
                  Be among our first featured client stories.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  We publish client reviews only after project completion and direct client
                  approval. Approved testimonials appear here automatically.
                </p>
              </div>
              <Link
                href="#contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-gold/40 px-5 py-2.5 text-sm font-medium text-gold-light transition-all duration-300 hover:bg-gold hover:text-[#0f0e0b]"
              >
                Start a project
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      )}
    </Section>
  );
}
