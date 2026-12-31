"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Database, Monitor, Server, Wrench } from "lucide-react";
import { skills } from "@/data/portfolio";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const CATEGORY_ICONS = [Monitor, Server, Database, Wrench];

const PROFICIENCY: Record<string, number> = {
  Frontend: 95, Backend: 88, Database: 82, "Tools & Deployment": 85,
};

function ProgressBar({ value, inView }: { value: number; inView: boolean }) {
  return (
    <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-line">
      <motion.div
        className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-gold-dim via-gold to-gold-light"
        initial={{ width: 0 }}
        animate={inView ? { width: `${value}%` } : { width: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        {/* Shimmer on the bar */}
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer-bar"
        />
      </motion.div>
      {/* Glow dot at end */}
      <motion.div
        className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_8px_rgba(212,175,106,0.9)]"
        initial={{ left: 0, opacity: 0 }}
        animate={inView ? { left: `calc(${value}% - 6px)`, opacity: 1 } : { left: 0, opacity: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      />
    </div>
  );
}

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        index="03"
        label="Skills & Technologies"
        title={
          <>
            A focused, modern{" "}
            <em className="font-serif font-medium italic text-gold-light">
              tech stack.
            </em>
          </>
        }
        description="Battle-tested tools chosen for performance, maintainability, and rapid iteration."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {skills.map((group, idx) => {
          const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
          const proficiency = PROFICIENCY[group.category] ?? 80;
          return <SkillCard key={group.category} group={group} Icon={Icon} proficiency={proficiency} delay={idx * 0.08} />;
        })}
      </div>
    </Section>
  );
}

function SkillCard({
  group,
  Icon,
  proficiency,
  delay,
}: {
  group: (typeof skills)[number];
  Icon: typeof Monitor;
  proficiency: number;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <Reveal delay={delay}>
      <div
        ref={ref}
        className="spotlight-card bento-glow group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/70 p-7 transition-all duration-500 hover:-translate-y-0.5 hover:border-gold/25 sm:p-8"
      >
        {/* Top shimmer on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-gold/6 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="grid size-11 place-items-center rounded-xl border border-gold/25 bg-gold/8 text-gold transition-all duration-300 group-hover:bg-gold/15 group-hover:shadow-[0_0_20px_rgba(212,175,106,0.2)]">
              <Icon className="size-4.5" />
            </span>
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-gold uppercase">
                {group.index}
              </p>
              <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">
                {group.category}
              </h3>
            </div>
          </div>
          <span className="font-mono text-sm font-semibold text-gold-light">
            {proficiency}%
          </span>
        </div>

        {/* Progress bar */}
        <div className="mt-5">
          <ProgressBar value={proficiency} inView={inView} />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ink-muted">
          {group.summary}
        </p>

        {/* Chips */}
        <ul className="mt-5 flex flex-wrap gap-2">
          {group.items.map((tech, i) => (
            <motion.li
              key={tech}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.35, delay: 0.3 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-block rounded-lg border border-line bg-elevated px-3 py-1.5 font-mono text-[11px] text-ink-secondary transition-all duration-200 hover:border-gold/40 hover:bg-gold/8 hover:text-gold-light hover:shadow-[0_0_12px_rgba(212,175,106,0.15)]">
                {tech}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
