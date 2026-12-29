import { Database, Monitor, Server, Wrench } from "lucide-react";
import { skills } from "@/data/portfolio";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const CATEGORY_ICONS = [Monitor, Server, Database, Wrench];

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

      <div className="grid gap-6 md:grid-cols-2">
        {skills.map((group, idx) => {
          const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
          return (
            <Reveal key={group.category} delay={idx * 0.06}>
              <div className="flex h-full flex-col rounded-xl border border-line bg-surface/70 p-7 transition-colors duration-300 hover:border-line-strong sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="grid size-10 place-items-center rounded-md border border-gold/30 bg-gold-soft text-gold">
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
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {group.summary}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-line bg-elevated px-3 py-1.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-gold/40 hover:text-gold-light"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
