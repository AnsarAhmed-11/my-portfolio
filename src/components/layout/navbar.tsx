"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/site-config";
import { buttonVariants } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled || menuOpen
          ? "border-b border-line/60 bg-background/80 shadow-[0_1px_0_rgba(39,37,34,0.8),0_8px_32px_-8px_rgba(0,0,0,0.4)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-[76px] w-full max-w-[1240px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          onClick={closeMenu}
          className="group flex items-center gap-3 focus-visible:rounded-sm"
          aria-label={`${SITE_CONFIG.name} Home`}
        >
          <span className="grid size-8 place-items-center border border-gold/70 font-serif text-base italic text-gold transition-colors group-hover:bg-gold group-hover:text-[#0f0e0b]">
            {SITE_CONFIG.monogram}
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[12px] font-bold tracking-[0.2em] text-ink uppercase">
              Ahmed<span className="text-gold">.</span>
            </span>
            <span className="mt-1 font-mono text-[9px] tracking-[0.22em] text-ink-muted uppercase">
              Developers
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-ink-muted transition-colors hover:text-gold-light"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/#contact"
            className={cn(
              buttonVariants({ variant: "gold", size: "sm" }),
              "h-9 px-4 text-xs tracking-wide"
            )}
          >
            Get a Website
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-gold/50 hover:text-gold-light md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={prefersReduced ? false : { opacity: 0, y: -8 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-line bg-elevated md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-5 sm:px-8">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="border-b border-line/60 py-3.5 text-sm font-medium text-ink-secondary transition-colors last:border-b-0 hover:text-gold-light"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                onClick={closeMenu}
                className={cn(
                  buttonVariants({ variant: "gold", size: "lg" }),
                  "mt-4 w-full"
                )}
              >
                Get a Website
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
