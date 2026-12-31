"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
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
  layout:        LayoutTemplate,
  building:      Building2,
  "shopping-bag": ShoppingBag,
  layers:        Layers,
  dashboard:     LayoutDashboard,
  code:          Code2,
  gauge:         Gauge,
};

function SpotlightCard({ service, index }: { service: ServiceItem; index: number }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const Icon = ICON_MAP[service.icon];

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty("--mouse-x", `${x}%`);
    card.style.setProperty("--mouse-y", `${y}%`);
  };

  return (
    <Reveal delay={index * 0.06}>
      <Link
        ref={cardRef}
        href="#contact"
        onMouseMove={handleMouseMove}
        className="spotlight-card glow-card group relative flex gap-5 overflow-hidden rounded-2xl border border-line bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/30 hover:bg-surface sm:p-7"
      >
        {/* Shimmer top on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Icon */}
        <div className="mt-0.5 shrink-0">
          <div className="grid size-12 place-items-center rounded-xl border border-gold/25 bg-gold/8 text-gold transition-all duration-300 group-hover:bg-gold/15 group-hover:shadow-[0_0_24px_rgba(212,175,106,0.25)]">
            <Icon className="size-5" />
          </div>
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] tracking-[0.14em] text-gold opacity-70">
                {service.index}
              </span>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-ink transition-colors group-hover:text-gold-light">
                {service.title}
              </h3>
            </div>
            <span className="shrink-0 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100">
              <ArrowUpRight className="size-4 text-gold" />
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {service.description}
          </p>
        </div>
      </Link>
    </Reveal>
  );
}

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
        description="Focused web development capabilities — from sharp launch portfolios to full stack applications."
      />

      <motion.div
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        {services.map((service, idx) => (
          <SpotlightCard key={service.title} service={service} index={idx} />
        ))}
      </motion.div>
    </Section>
  );
}
