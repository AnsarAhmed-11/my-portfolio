import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";

const TONE_GRADIENTS: Record<ProjectItem["tone"], string> = {
  plum: "from-[#282130] via-[#17151b] to-[#111014]",
  amber: "from-[#35291a] via-[#181612] to-[#11100e]",
  blue: "from-[#1a2832] via-[#13181d] to-[#0f1316]",
};

export function Projects({ items }: { items: ProjectItem[] }) {
  return (
    <Section id="projects">
      <SectionHeading
        index="04"
        label="Featured Projects"
        title={
          <>
            Selected{" "}
            <em className="font-serif font-medium italic text-gold-light">
              work.
            </em>
          </>
        }
        description="Real projects crafted across e-commerce, business platforms, and awards management."
      />

      {items.length === 0 ? (
        <div className="rounded-xl border border-line bg-surface p-10 text-center">
          <p className="text-sm text-ink-muted">
            Project case studies are being updated. Reach out to request a live
            walkthrough of recent builds.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {items.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.08} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-gold/45">
                <div
                  className={cn(
                    "relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-gradient-to-br",
                    TONE_GRADIENTS[project.tone] ?? TONE_GRADIENTS.amber
                  )}
                >
                  {project.thumbnail ? (
                    <Image
                      src={project.thumbnail}
                      alt={`${project.title} — ${project.category} screenshot`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col justify-between p-6">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-10 -bottom-12 size-44 rounded-full border border-gold/15"
                      />
                      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                        <span>{project.number}</span>
                        <span>{project.category}</span>
                      </div>
                      <div>
                        <span className="font-serif text-5xl italic leading-none text-ink/90">
                          {project.monogram}
                          <span className="text-gold">.</span>
                        </span>
                        <p className="mt-2 font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                          Preview screenshot pending
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-gold uppercase">
                      {project.category}
                    </span>
                    <span className="font-mono text-[10px] text-ink-muted">
                      {project.number}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink">
                    {project.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                    {project.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded border border-line bg-elevated px-2.5 py-1 font-mono text-[10px] text-ink-secondary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-line pt-5">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "gold", size: "sm" }),
                          "text-xs"
                        )}
                      >
                        Live Demo
                        <ExternalLink className="size-3.5" />
                      </a>
                    ) : null}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                          "text-xs"
                        )}
                      >
                        GitHub
                        <Github className="size-3.5" />
                      </a>
                    ) : null}

                    <Link
                      href="#contact"
                      className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-gold-light"
                    >
                      {project.liveUrl || project.githubUrl
                        ? "Enquire"
                        : "Request walkthrough"}
                      <ArrowUpRight className="size-3.5 text-gold" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  );
}
