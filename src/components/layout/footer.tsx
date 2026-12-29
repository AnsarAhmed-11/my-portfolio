import Link from "next/link";
import { ArrowUpRight, Github, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { services } from "@/data/portfolio";
import {
  buildWhatsAppUrl,
  type PublicSiteSettings,
  SITE_CONFIG,
} from "@/lib/site-config";
import { Container } from "@/components/ui/section";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export function Footer({ settings }: { settings?: PublicSiteSettings }) {
  const brandName = settings?.brandName || SITE_CONFIG.name;
  const email = settings?.contactEmail || SITE_CONFIG.email;
  const socialLinks = settings?.socialLinks ?? SITE_CONFIG.socialLinks;
  const whatsappUrl = buildWhatsAppUrl("general", settings?.whatsappNumber);
  const year = new Date().getFullYear();

  const socials = [
    { label: "GitHub", href: socialLinks.github, icon: Github },
    { label: "LinkedIn", href: socialLinks.linkedin, icon: Linkedin },
    { label: "Instagram", href: socialLinks.instagram, icon: Instagram },
  ].filter((item): item is { label: string; href: string; icon: typeof Github } =>
    Boolean(item.href && item.href.trim().length > 0)
  );

  return (
    <footer className="border-t border-line bg-elevated">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="grid size-8 place-items-center border border-gold/70 font-serif text-base italic text-gold">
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
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-muted">
              A web development studio building thoughtful, responsive websites,
              e-commerce storefronts, and full stack web applications with
              Next.js and the MERN stack.
            </p>
            <p className="mt-4 font-mono text-[11px] tracking-[0.14em] text-gold/90 uppercase">
              Portfolio · Business · Full Stack
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] tracking-[0.16em] text-ink uppercase">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-muted transition-colors hover:text-gold-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] tracking-[0.16em] text-ink uppercase">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 6).map((service) => (
                <li key={service.title}>
                  <Link
                    href="/#services"
                    className="text-sm text-ink-muted transition-colors hover:text-gold-light"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] tracking-[0.16em] text-ink uppercase">
              Contact
            </h3>
            <div className="mt-5 space-y-3.5 text-sm">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2.5 text-ink-secondary transition-colors hover:text-gold-light"
              >
                <Mail className="size-4 shrink-0 text-gold" />
                <span className="break-all">{email}</span>
              </a>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-ink-secondary transition-colors hover:text-gold-light"
                >
                  <MessageCircle className="size-4 shrink-0 text-gold" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="size-3.5 text-ink-muted" />
                </a>
              ) : null}

              {socials.length > 0 ? (
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {socials.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="inline-flex size-9 items-center justify-center rounded-md border border-line text-ink-muted transition-colors hover:border-gold/60 hover:text-gold-light"
                    >
                      <Icon className="size-4" />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-7 font-mono text-[11px] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {brandName}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS.</p>
        </div>
      </Container>
    </footer>
  );
}
