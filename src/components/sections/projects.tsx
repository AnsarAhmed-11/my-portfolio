"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";

const TONE_GRADIENTS: Record<ProjectItem["tone"], string> = {
  plum:  "from-[#2a1f38] via-[#17141e] to-[#0f0d12]",
  amber: "from-[#2a1e0f] via-[#161210] to-[#0f0d0b]",
  blue:  "from-[#162030] via-[#111820] to-[#0d1216]",
};

const TONE_GLOW: Record<ProjectItem["tone"], string> = {
  plum:  "rgba(160,100,220,0.18)",
  amber: "rgba(212,175,106,0.18)",
  blue:  "rgba(80,160,220,0.18)",
};

const TONE_ACCENT: Record<ProjectItem["tone"], string> = {
  plum:  "text-purple-300 border-purple-500/30 bg-purple-500/8",
  amber: "text-gold-light border-gold/30 bg-gold/8",
  blue:  "text-sky-300 border-sky-500/30 bg-sky-500/8",
};

function TiltCard({ project, idx }: { project: ProjectItem; idx: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const rawX  = useMotionValue(0);
  const rawY  = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 200, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 200, damping: 20 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top)  / rect.height - 0.5);
    card.style.setProperty("--mouse-x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    card.style.setProperty("--mouse-y", `${((e.clientY - rect.top)  / rect.height) * 100}%`);
  };
  const handleMouseLeave = () => { rawX.set(0); rawY.set(0); };

  return (
    <Reveal delay={idx * 0.1} className="h-full perspective-[1000px]">
      <motion.div
        ref={cardRef}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="h-full"
      >
        <article
          className="spotlight-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:border-gold/40"
          style={{
            boxShadow: `0 0 0 1px rgba(39,37,34,1), 0 20px 60px -15px rgba(0,0,0,0.5)`,
          }}
        >
          {/* Hover glow overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 rounded-2xl"
            style={{
              boxShadow: `0 0 60px -20px ${TONE_GLOW[project.tone] ?? TONE_GLOW.amber}`,
            }}
          />

          {/* Thumbnail / placeholder */}
          <div
            className={cn(
              "relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-gradient-to-br",
              TONE_GRADIENTS[project.tone] ?? TONE_GRADIENTS.amber
            )}
          >
            {project.thumbnail ? (
              <Image
                src={project.thumbnail}
                alt={`${project.title} screenshot`}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
              />
            ) : (
              <div className="relative flex h-full w-full flex-col justify-between p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -bottom-12 size-44 rounded-full border border-gold/10 opacity-60"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-6 -top-6 size-28 rounded-full bg-current opacity-[0.03]"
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
                    Screenshot pending
                  </p>
                </div>
              </div>
            )}

            {/* Top shimmer line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          </div>

          {/* Body */}
          <div className="flex flex-1 flex-col p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <span className={cn("rounded-md border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase", TONE_ACCENT[project.tone])}>
                {project.category}
              </span>
              <span className="font-mono text-[10px] text-ink-muted">{project.number}</span>
            </div>

            <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink transition-colors group-hover:text-gold-light">
              {project.title}
            </h3>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
              {project.description}
            </p>

            <ul className="mt-5 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded border border-line bg-elevated px-2.5 py-1 font-mono text-[10px] text-ink-secondary transition-colors hover:border-gold/30 hover:text-gold-light"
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
                  className={cn(buttonVariants({ variant: "gold", size: "sm" }), "text-xs shimmer-btn")}
                >
                  Live Demo <ExternalLink className="size-3.5" />
                </a>
              ) : null}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }), "text-xs")}
                >
                  GitHub <Github className="size-3.5" />
                </a>
              ) : null}

              <Link
                href="#contact"
                className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-gold-light"
              >
                {project.liveUrl || project.githubUrl ? "Enquire" : "Request walkthrough"}
                <ArrowUpRight className="size-3.5 text-gold" />
              </Link>
            </div>
          </div>
        </article>
      </motion.div>
    </Reveal>
  );
}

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
        <div className="rounded-2xl border border-dashed border-line-strong bg-surface/60 p-12 text-center">
          <p className="text-sm text-ink-muted">
            Project case studies are being updated. Reach out to request a live walkthrough.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3" style={{ perspective: "1000px" }}>
          {items.map((project, idx) => (
            <TiltCard key={project.slug} project={project} idx={idx} />
          ))}
        </div>
      )}
    </Section>
  );
}
