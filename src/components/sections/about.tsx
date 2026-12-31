import { Code2, Compass, Layers, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Section, SectionLabel } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const PILLARS = [
  {
    icon: Compass,
    title: "Conversion-first clarity",
    description:
      "Every layout, heading, and CTA is structured to guide visitors calmly from discovery to enquiry.",
    span: "lg:col-span-1",
    accent: "from-[#1a1711] to-[#0f0e0c]",
  },
  {
    icon: Layers,
    title: "Modern full stack craft",
    description:
      "Built on Next.js, TypeScript, React, Node.js and MongoDB — clean architecture that stays easy to extend.",
    span: "lg:col-span-1",
    accent: "from-[#111318] to-[#0f0e0c]",
  },
  {
    icon: ShieldCheck,
    title: "Dependable fundamentals",
    description:
      "Responsive screens, semantic HTML, technical SEO, validation and thoughtful performance by default.",
    span: "lg:col-span-1",
    accent: "from-[#13110e] to-[#0f0e0c]",
  },
];

const STACK_BADGES = [
  "Next.js", "React", "TypeScript", "Node.js",
  "MongoDB", "Tailwind CSS", "Framer Motion", "REST APIs",
  "Vercel", "Resend",
];

export function About() {
  return (
    <Section id="about" bordered={false}>
      <SectionLabel index="01" label="About" />

      <div className="mt-10 grid gap-5 lg:grid-cols-3 lg:grid-rows-[auto_auto]">

        {/* ── Hero bento card ── */}
        <Reveal className="lg:col-span-2 lg:row-span-2">
          <div className="spotlight-card bento-glow relative h-full overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-[#161410] via-[#0f0e0c] to-[#131110] p-8 transition-all duration-500 sm:p-10">
            {/* Background shimmer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 -right-32 size-72 rounded-full bg-gold/8 blur-[80px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
            />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/8 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-gold uppercase">
                <Sparkles className="size-3" />
                Ahmed Developers
              </span>

              <h2 className="mt-6 text-3xl font-semibold leading-[1.06] tracking-[-0.04em] text-ink sm:text-4xl lg:text-[2.8rem]">
                Engineering clarity
                <br />
                meets{" "}
                <em className="font-serif font-medium italic text-gold-gradient">
                  editorial restraint.
                </em>
              </h2>

              <p className="mt-6 max-w-lg text-base leading-[1.8] text-ink-secondary">
                I&apos;m <strong className="font-semibold text-ink">Ansar</strong>, the developer
                behind Ahmed Developers — a studio focused on crafting reliable, high-performing
                digital products with the MERN stack and Next.js.
              </p>
              <p className="mt-4 max-w-lg text-sm leading-[1.9] text-ink-muted">
                Good websites don&apos;t rely on visual noise. They pair crisp typography, honest
                messaging, and fast engineering so your brand looks trustworthy from the very
                first scroll.
              </p>

              {/* Stack badges */}
              <div className="mt-8 flex flex-wrap gap-2">
                {STACK_BADGES.map((tech, i) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line bg-elevated px-3 py-1 font-mono text-[11px] text-ink-secondary transition-colors hover:border-gold/40 hover:text-gold-light"
                    style={{ transitionDelay: `${i * 30}ms` }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* ── Pillar cards ── */}
        {PILLARS.map(({ icon: Icon, title, description, span: _span, accent }, i) => (
          <Reveal key={title} delay={i * 0.08}>
            <div className={`spotlight-card bento-glow group relative h-full overflow-hidden rounded-2xl border border-line bg-gradient-to-br ${accent} p-6 transition-all duration-500 hover:-translate-y-0.5`}>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="mb-4 inline-grid size-11 place-items-center rounded-xl border border-gold/25 bg-gold/8 text-gold transition-all duration-300 group-hover:bg-gold/15 group-hover:shadow-[0_0_20px_rgba(212,175,106,0.2)]">
                <Icon className="size-5" />
              </div>
              <h3 className="text-base font-semibold tracking-[-0.015em] text-ink">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {description}
              </p>
            </div>
          </Reveal>
        ))}

        {/* ── Extra stat bento ── */}
        <Reveal delay={0.24}>
          <div className="spotlight-card bento-glow group relative overflow-hidden rounded-2xl border border-gold/20 bg-gradient-to-br from-[#1a1711] to-[#0f0e0c] p-6 transition-all duration-500">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -right-10 size-32 rounded-full bg-gold/10 blur-2xl"
            />
            <div className="relative flex items-start justify-between">
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-gold uppercase">
                  Availability
                </p>
                <p className="mt-2 text-2xl font-semibold text-ink">Open to Work</p>
                <p className="mt-1.5 text-xs text-ink-muted">
                  3–5 day delivery for portfolios
                </p>
              </div>
              <div className="grid size-10 place-items-center rounded-xl border border-gold/25 bg-gold/8 text-gold">
                <Zap className="size-4.5" />
              </div>
            </div>
            <div className="mt-5 flex items-center gap-2">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-xs text-emerald-300">Currently accepting projects</span>
            </div>
          </div>
        </Reveal>

        {/* ── Craft bento ── */}
        <Reveal delay={0.3}>
          <div className="spotlight-card bento-glow group relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-[#111318] to-[#0f0e0c] p-6 transition-all duration-500">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
            />
            <div className="mb-3 inline-grid size-11 place-items-center rounded-xl border border-gold/25 bg-gold/8 text-gold">
              <Code2 className="size-5" />
            </div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
              Approach
            </p>
            <p className="mt-2 text-base font-semibold text-ink">
              Clean code, clear scope, honest timelines.
            </p>
          </div>
        </Reveal>

      </div>
    </Section>
  );
}
