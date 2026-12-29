import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Code2,
  Gauge,
  Layers,
  LayoutDashboard,
  LayoutTemplate,
  ShoppingBag,
} from "lucide-react";
import { services, type ServiceItem } from "@/data/portfolio";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const ICON_MAP: Record<ServiceItem["icon"], typeof Code2> = {
  layout: LayoutTemplate,
  building: Building2,
  "shopping-bag": ShoppingBag,
  layers: Layers,
  dashboard: LayoutDashboard,
  code: Code2,
  gauge: Gauge,
};

export function Services() {
  return (
    <Section id="services">
      <SectionHeading
        index="02"
        label="Services"
        title={
          <>
            Solutions built for{" "}
            <em className="font-serif font-medium italic text-gold-light">
              real goals.
            </em>
          </>
        }
        description="Focused web development capabilities—from sharp launch portfolios to full stack applications."
      />

      <div className="divide-y divide-line border-t border-b border-line">
        {services.map((service, idx) => {
          const Icon = ICON_MAP[service.icon];
          return (
            <Reveal key={service.title} delay={idx * 0.04}>
              <Link
                href={`#contact`}
                className="group grid items-center gap-4 py-7 transition-colors duration-200 hover:bg-elevated/60 sm:grid-cols-[56px_1.2fr_1.4fr_36px] sm:gap-6 sm:px-3"
              >
                <span className="hidden font-mono text-[11px] tracking-[0.14em] text-gold sm:block">
                  {service.index}
                </span>

                <div className="flex items-center gap-3.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-md border border-line bg-surface text-gold transition-colors group-hover:border-gold/50">
                    <Icon className="size-4.5" />
                  </span>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink transition-colors group-hover:text-gold-light">
                    {service.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-ink-muted">
                  {service.description}
                </p>

                <span className="hidden size-9 place-items-center rounded-full border border-line text-ink-muted transition-all duration-200 group-hover:border-gold group-hover:bg-gold group-hover:text-[#0f0e0b] sm:grid">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
