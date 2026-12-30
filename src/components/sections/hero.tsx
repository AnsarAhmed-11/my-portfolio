import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  formatINR,
  type PublicSiteSettings,
  SITE_CONFIG,
} from "@/lib/site-config";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const AVAILABILITY_DOT: Record<
  PublicSiteSettings["availabilityStatus"],
  { ping: string; dot: string }
> = {
  available: { ping: "bg-gold", dot: "bg-gold" },
  limited: { ping: "bg-amber-400", dot: "bg-amber-400" },
  booked: { ping: "bg-rose-400", dot: "bg-rose-400" },
};

export function Hero({ settings }: { settings?: PublicSiteSettings }) {
  const availabilityStatus = settings?.availabilityStatus ?? "available";
  const availabilityText =
    settings?.availabilityText || "Available for new projects";
  const dotColors = AVAILABILITY_DOT[availabilityStatus] ?? AVAILABILITY_DOT.available;
  const starterPrice = settings?.offerPrice ?? SITE_CONFIG.offer.price;
  return (
    <section
      id="top"
      className="studio-ambient relative overflow-hidden border-b border-line"
    >
      <div
        aria-hidden="true"
        className="studio-grid-lines pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black,transparent)]"
      />

      <Container className="relative z-10 py-16 sm:py-24 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-3 rounded-full border border-line-strong bg-surface/80 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-ink-secondary uppercase backdrop-blur-sm">
                <span className="relative flex size-2">
                  <span
                    className={cn(
                      "absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 motion-reduce:hidden",
                      dotColors.ping
                    )}
                  />
                  <span
                    className={cn(
                      "relative inline-flex size-2 rounded-full",
                      dotColors.dot
                    )}
                  />
                </span>
                <span>{availabilityText}</span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-7 text-[clamp(2.8rem,6.4vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-ink">
                Ahmed Developers
                <span className="block font-serif font-medium italic text-gold-gradient">
                  Web craft built to convert.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-7 max-w-xl text-base leading-[1.75] text-ink-muted sm:text-[17px]">
                We design and engineer fast, refined websites, e-commerce
                storefronts, and full stack web applications using Next.js and
                the MERN stack—crafted to earn trust and turn visitors into
                clients.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href="#contact"
                  className={cn(
                    buttonVariants({ variant: "gold", size: "lg" }),
                    "w-full sm:w-auto"
                  )}
                >
                  Get a Website
                  <ArrowUpRight className="size-4" />
                </Link>
                <Link
                  href="#projects"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "w-full sm:w-auto"
                  )}
                >
                  Explore Projects
                  <ArrowDownRight className="size-4 text-gold" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <dl className="mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-line pt-7 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                    Core Stack
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-ink">
                    Next.js &amp; MERN
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                    Starter Offer
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-gold-light">
                    From {formatINR(starterPrice)}
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                    Focus
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-ink">
                    Speed &amp; Conversion
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.18} className="relative mx-auto w-full max-w-[420px] lg:ml-auto lg:mr-0">
            <div className="relative overflow-hidden rounded-xl border border-line-strong bg-gradient-to-br from-[#191815] via-[#111113] to-[#1e1a13] p-7 shadow-2xl sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-gold/10 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
              />

              <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                <span>Digital Studio</span>
                <span className="text-gold">Est. Craft</span>
              </div>

              <div className="relative my-10 flex items-center justify-center">
                <div className="grid size-44 place-items-center rounded-full border border-gold/25 bg-[#0e0e10]/60 shadow-[inset_0_0_50px_rgba(212,175,106,0.08)] sm:size-48">
                  <div className="grid size-32 place-items-center rounded-full border border-line-strong bg-gradient-to-b from-surface to-elevated sm:size-36">
                    <span className="font-serif text-7xl italic leading-none text-ink sm:text-8xl">
                      A<span className="text-gold">.</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative space-y-3 border-t border-line pt-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted">Engineering</span>
                  <span className="font-mono text-ink-secondary">
                    React · Next.js · Node
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted">Design Language</span>
                  <span className="font-mono text-ink-secondary">
                    Editorial · Minimal
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted">Delivery</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-gold-light">
                    <Sparkles className="size-3 text-gold" />
                    Mobile-First · SEO Ready
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
