"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/portfolio";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function Faq({
  items,
  index = "07",
  label = "FAQ",
  id = "faq",
}: {
  items: FaqItem[];
  index?: string;
  label?: string;
  id?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <Section id={id}>
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Left heading */}
        <div>
          <SectionHeading
            index={index}
            label={label}
            align="left"
            className="mb-0"
            title={
              <>
                Common{" "}
                <em className="font-serif font-medium italic text-gold-light">
                  questions.
                </em>
              </>
            }
            description="Straight answers on timelines, domain & hosting, payments, revisions, SEO, and custom development."
          />

          {/* Decorative floating card */}
          <Reveal delay={0.15}>
            <div className="mt-10 hidden overflow-hidden rounded-2xl border border-gold/20 bg-gradient-to-br from-[#1a1711] to-surface p-6 lg:block">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
              />
              <p className="font-mono text-[10px] tracking-[0.16em] text-gold uppercase">
                Quick Answers
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Still have questions? Email or WhatsApp us — we respond within
                a few hours during business days.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Right accordion */}
        <div className="space-y-3">
          {items.map((item, idx) => {
            const isOpen    = openIndex === idx;
            const panelId   = `${id}-panel-${idx}`;
            const triggerId = `${id}-trigger-${idx}`;

            return (
              <Reveal key={item.question} delay={idx * 0.04}>
                <div
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-gold/35 bg-gradient-to-br from-[#1c1810] to-surface shadow-[0_0_30px_-10px_rgba(212,175,106,0.2)]"
                      : "border-line bg-surface/60 hover:border-line-strong"
                  }`}
                >
                  {isOpen && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
                    />
                  )}

                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:text-gold-light"
                    >
                      <span className="text-base font-medium text-ink sm:text-[17px]">
                        {item.question}
                      </span>
                      <span
                        className={`grid size-7 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "border-gold/50 bg-gold/15 text-gold rotate-180"
                            : "border-line text-ink-muted"
                        }`}
                      >
                        <ChevronDown className="size-4 transition-transform duration-300" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                        animate={prefersReduced ? undefined : { height: "auto", opacity: 1 }}
                        exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 pr-14 text-sm leading-[1.85] text-ink-muted sm:text-[15px]">
                          {item.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
