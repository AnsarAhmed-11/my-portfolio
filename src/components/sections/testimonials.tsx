import Link from "next/link";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import type { TestimonialItem } from "@/data/portfolio";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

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
        description="Only genuine, approved client feedback is published here—never fabricated quotes or inflated ratings."
      />

      {items.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08} className="h-full">
              <blockquote className="flex h-full flex-col rounded-xl border border-line bg-surface p-7 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <Quote className="size-5 text-gold" />
                  {item.rating ? (
                    <div
                      className="flex items-center gap-0.5 text-gold"
                      aria-label={`Rated ${item.rating} out of 5`}
                    >
                      {Array.from({ length: Math.min(5, Math.max(1, Math.round(item.rating))) }).map(
                        (_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="size-3.5 fill-gold text-gold"
                          />
                        )
                      )}
                    </div>
                  ) : null}
                </div>

                <p className="mt-5 flex-1 text-sm leading-[1.85] text-ink-secondary">
                  “{item.feedback}”
                </p>

                <footer className="mt-6 border-t border-line pt-4">
                  <p className="text-sm font-semibold text-ink">
                    {item.clientName}
                  </p>
                  {item.designation || item.company ? (
                    <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                      {[item.designation, item.company]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  ) : null}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      ) : (
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-line bg-surface/60 p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] tracking-[0.14em] text-gold uppercase">
                Verified Reviews Only
              </p>
              <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                Be among our first featured client stories.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                We publish client reviews only after project completion and
                direct client approval. Approved testimonials appear here
                automatically.
              </p>
            </div>
            <Link
              href="#contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-md border border-gold/45 px-5 py-2.5 text-sm font-medium text-gold-light transition-colors hover:bg-gold hover:text-[#0f0e0b]"
            >
              Start a project
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      )}
    </Section>
  );
}
