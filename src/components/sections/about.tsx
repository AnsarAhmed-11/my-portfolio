import { Compass, Layers, ShieldCheck } from "lucide-react";
import { Section, SectionLabel } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const PILLARS = [
  {
    icon: Compass,
    title: "Conversion-first clarity",
    description:
      "Every layout, heading, and call to action is structured to guide visitors calmly from discovery to enquiry.",
  },
  {
    icon: Layers,
    title: "Modern full stack craft",
    description:
      "Built on Next.js, TypeScript, React, Node.js, and MongoDB—clean architecture that stays easy to extend.",
  },
  {
    icon: ShieldCheck,
    title: "Dependable fundamentals",
    description:
      "Responsive screens, semantic HTML, technical SEO basics, validation, and thoughtful performance by default.",
  },
];

export function About() {
  return (
    <Section id="about" bordered={false}>
      <SectionLabel index="01" label="About" />

      <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal>
          <h2 className="text-3xl leading-[1.06] font-semibold tracking-[-0.04em] text-ink sm:text-5xl lg:text-[3.35rem]">
            Engineering clarity
            <br />
            meets{" "}
            <em className="font-serif font-medium italic text-gold-light">
              editorial restraint.
            </em>
          </h2>
          <p className="mt-8 max-w-xl text-base leading-[1.8] text-ink-secondary">
            I&apos;m Ansar, the developer behind{" "}
            <strong className="font-semibold text-ink">Ahmed Developers</strong>
            —a studio focused on crafting reliable, high-performing digital
            products with the MERN stack and Next.js.
          </p>
          <p className="mt-5 max-w-xl text-sm leading-[1.9] text-ink-muted sm:text-[15px]">
            Good websites don&apos;t rely on visual noise. They pair crisp
            typography, honest messaging, and fast engineering so your brand
            looks trustworthy from the very first scroll. Whether you need a
            personal portfolio, a business site, or a full stack web
            application, the process stays transparent from scoping to launch.
          </p>
        </Reveal>

        <div className="flex flex-col justify-between gap-6">
          {PILLARS.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <div className="flex gap-4 border-t border-line pt-6">
                <div className="grid size-10 shrink-0 place-items-center rounded-md border border-line-strong bg-surface text-gold">
                  <Icon className="size-4.5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold tracking-[-0.015em] text-ink">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
