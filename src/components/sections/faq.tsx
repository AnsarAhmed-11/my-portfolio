"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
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
        </div>

        <div className="divide-y divide-line border-t border-b border-line">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `${id}-panel-${idx}`;
            const triggerId = `${id}-trigger-${idx}`;
            return (
              <Reveal key={item.question} delay={idx * 0.03}>
                <div>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-gold-light"
                    >
                      <span className="text-base font-medium text-ink sm:text-[17px]">
                        {item.question}
                      </span>
                      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-gold transition-colors">
                        {isOpen ? (
                          <Minus className="size-4" />
                        ) : (
                          <Plus className="size-4" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={
                          prefersReduced
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={
                          prefersReduced
                            ? undefined
                            : { height: "auto", opacity: 1 }
                        }
                        exit={
                          prefersReduced
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-10 text-sm leading-[1.85] text-ink-muted sm:text-[15px]">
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
