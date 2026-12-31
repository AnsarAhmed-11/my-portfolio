"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Sparkles, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  formatINR,
  type PublicSiteSettings,
  SITE_CONFIG,
} from "@/lib/site-config";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

/* ── Availability colours ── */
const AVAILABILITY_DOT: Record<
  PublicSiteSettings["availabilityStatus"],
  { ping: string; dot: string; label: string }
> = {
  available: { ping: "bg-emerald-400", dot: "bg-emerald-400", label: "text-emerald-300" },
  limited:   { ping: "bg-amber-400",   dot: "bg-amber-400",   label: "text-amber-300"   },
  booked:    { ping: "bg-rose-400",    dot: "bg-rose-400",    label: "text-rose-300"     },
};

/* ── Typewriter ── */
const ROTATING_WORDS = ["Websites", "Applications", "Storefronts", "Dashboards", "Experiences"];

function Typewriter() {
  const [index, setIndex]     = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const word = ROTATING_WORDS[index % ROTATING_WORDS.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && display.length < word.length) {
      timeout = setTimeout(() => setDisplay(word.slice(0, display.length + 1)), 80);
    } else if (!deleting && display.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && display.length > 0) {
      timeout = setTimeout(() => setDisplay(display.slice(0, -1)), 45);
    } else {
      setDeleting(false);
      setIndex((i) => i + 1);
    }
    return () => clearTimeout(timeout);
  }, [display, deleting, index, prefersReduced]);

  if (prefersReduced) return <span className="text-gold-gradient">Websites.</span>;

  return (
    <span className="text-gold-gradient">
      {display}
      <span className="ml-0.5 inline-block h-[0.9em] w-[3px] translate-y-[2px] animate-pulse rounded-sm bg-gold align-middle" />
    </span>
  );
}

/* ── Animated dot grid background ── */
function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    canvas.addEventListener("mousemove", onMouseMove);

    const GAP  = 36;
    const SIZE = 1.2;
    const MAX_DIST = 120;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cols = Math.ceil(canvas.width  / GAP) + 1;
      const rows = Math.ceil(canvas.height / GAP) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * GAP;
          const y = r * GAP;
          const dx = x - mouseRef.current.x;
          const dy = y - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const proximity = Math.max(0, 1 - dist / MAX_DIST);

          const alpha = 0.08 + proximity * 0.55;
          const size  = SIZE + proximity * 2;

          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(212,175,106,${alpha})`;
          ctx.fill();
        }
      }
      rafRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      canvas.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-auto absolute inset-0 h-full w-full opacity-70"
      aria-hidden="true"
    />
  );
}

/* ── Stats counter ── */
function StatCounter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) { setCount(to); return; }
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();
      let start = 0;
      const step = () => {
        start += Math.ceil(to / 40);
        if (start >= to) { setCount(to); return; }
        setCount(start);
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to, prefersReduced]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/* ── Main Hero ── */
export function Hero({ settings }: { settings?: PublicSiteSettings }) {
  const availabilityStatus = settings?.availabilityStatus ?? "available";
  const availabilityText   = settings?.availabilityText || "Available for new projects";
  const dotColors          = AVAILABILITY_DOT[availabilityStatus] ?? AVAILABILITY_DOT.available;
  const starterPrice       = settings?.offerPrice ?? SITE_CONFIG.offer.price;
  const prefersReduced     = useReducedMotion();

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="top"
      className="aurora-bg relative min-h-[92vh] overflow-hidden border-b border-line/60"
    >
      {/* Interactive dot grid */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,black,transparent)]">
        <DotGrid />
      </div>

      {/* Radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(212,175,106,0.10) 0%, transparent 70%)",
        }}
      />

      <Container className="relative z-10 flex min-h-[92vh] flex-col justify-center py-16 sm:py-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* ── Left column ── */}
          <div>
            {/* Availability badge */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              <div className="inline-flex animate-float items-center gap-3 rounded-full border border-line-strong bg-surface/80 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-ink-secondary uppercase backdrop-blur-sm">
                <span className="relative flex size-2.5">
                  <span className={cn("absolute inline-flex h-full w-full rounded-full opacity-70 animate-ping-slow", dotColors.ping)} />
                  <span className={cn("relative inline-flex size-2.5 rounded-full", dotColors.dot)} />
                </span>
                <span className={dotColors.label}>{availabilityText}</span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
              className="mt-7 text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.97] tracking-[-0.045em] text-ink"
            >
              <span className="block">We build</span>
              <Typewriter />
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease }}
              className="mt-7 max-w-xl text-base leading-[1.75] text-ink-muted sm:text-[17px]"
            >
              Ahmed Developers engineers fast, refined websites, e-commerce
              storefronts, and full stack web applications with Next.js &amp;
              the MERN stack — crafted to earn trust and turn visitors into clients.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Link
                href="#contact"
                className={cn(
                  buttonVariants({ variant: "gold", size: "lg" }),
                  "shimmer-btn w-full px-8 sm:w-auto"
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
                <Zap className="size-4 text-gold" />
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.dl
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42, ease }}
              className="mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-line pt-7 sm:grid-cols-3"
            >
              {[
                { label: "Core Stack",     value: "Next.js & MERN",          isText: true },
                { label: "Starter Offer",  value: formatINR(starterPrice),   isText: true, gold: true },
                { label: "Projects Done",  num: 10, suffix: "+",             isText: false },
              ].map((s) => (
                <div key={s.label}>
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                    {s.label}
                  </dt>
                  <dd className={cn("mt-1.5 text-sm font-semibold", s.gold ? "text-gold-light" : "text-ink")}>
                    {s.isText ? (
                      s.value
                    ) : (
                      <StatCounter to={s.num!} suffix={s.suffix} />
                    )}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* ── Right column — floating card ── */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: 30, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease }}
            className="relative mx-auto w-full max-w-[420px] lg:ml-auto lg:mr-0"
          >
            {/* Outer glow ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-3xl"
              style={{
                background:
                  "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(212,175,106,0.12), transparent 70%)",
              }}
            />

            <div className="border-beam relative overflow-hidden rounded-2xl border border-line-strong bg-gradient-to-br from-[#191815] via-[#111113] to-[#1e1a13] p-7 shadow-2xl sm:p-8">
              {/* Top shimmer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-gold/10 blur-3xl"
              />

              <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                <span>Digital Studio</span>
                <span className="inline-flex items-center gap-1 text-gold">
                  <Sparkles className="size-3" />
                  Est. Craft
                </span>
              </div>

              {/* Monogram */}
              <div className="relative my-9 flex items-center justify-center">
                <div className="relative grid size-44 place-items-center rounded-full border border-gold/20 sm:size-48">
                  {/* Spinning ring */}
                  <svg
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full animate-spin [animation-duration:14s]"
                    viewBox="0 0 200 200"
                  >
                    <circle
                      cx="100" cy="100" r="97"
                      fill="none"
                      stroke="url(#grad-spin)"
                      strokeWidth="1"
                      strokeDasharray="12 8"
                      opacity="0.5"
                    />
                    <defs>
                      <linearGradient id="grad-spin" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%"   stopColor="#d4af6a" stopOpacity="0" />
                        <stop offset="50%"  stopColor="#d4af6a" stopOpacity="1" />
                        <stop offset="100%" stopColor="#d4af6a" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="grid size-32 place-items-center rounded-full border border-line-strong bg-gradient-to-b from-surface to-elevated shadow-[inset_0_0_30px_rgba(212,175,106,0.06)] sm:size-36">
                    <span className="font-serif text-7xl italic leading-none text-ink sm:text-8xl">
                      A<span className="text-gold">.</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Info rows */}
              <div className="relative space-y-3 border-t border-line pt-5">
                {[
                  { label: "Engineering",    value: "React · Next.js · Node" },
                  { label: "Design",         value: "Editorial · Minimal"    },
                  { label: "Delivery",       value: "Mobile-First · SEO"     },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between text-xs">
                    <span className="text-ink-muted">{row.label}</span>
                    <span className="font-mono text-ink-secondary">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
