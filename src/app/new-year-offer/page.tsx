import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Info,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { Faq } from "@/components/sections/faq";
import { EnquiryForm } from "@/components/sections/contact";
import { Container, Section, SectionLabel } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { OfferCountdown } from "@/components/ui/offer-countdown";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  buildWhatsAppUrl,
  formatINR,
  isOfferActive,
  SITE_CONFIG,
} from "@/lib/site-config";
import { getPublicSiteSettings } from "@/lib/public-data";
import type { FaqItem } from "@/data/portfolio";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "New Year 2027 Portfolio Website Offer — ₹1,999",
  description:
    "Launch a clean, responsive one-page portfolio website starting at ₹1,999 under the Ahmed Developers New Year 2027 introductory offer. Clear scope, transparent exclusions, and fast delivery.",
  alternates: {
    canonical: "/new-year-offer",
  },
  openGraph: {
    title: "New Year 2027 Offer — Portfolio Website at ₹1,999 | Ahmed Developers",
    description:
      "Responsive one-page portfolio website with About, Skills, Projects, Contact, WhatsApp integration, and basic technical SEO.",
    url: `${SITE_CONFIG.url}/new-year-offer`,
    siteName: SITE_CONFIG.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "New Year 2027 Offer — Portfolio Website at ₹1,999",
    description:
      "One-page responsive portfolio website starting at ₹1,999 by Ahmed Developers. Clear deliverables and exclusions.",
  },
};

const OFFER_DELIVERABLES = [
  "One-page editorial portfolio tailored to your profile",
  "Fully responsive layout for mobile, tablet, and desktop",
  "Dedicated About, Skills, Projects & Contact sections",
  "WhatsApp direct-enquiry button with prefilled message",
  "Basic technical SEO (titles, meta description, semantic HTML, sitemap)",
  "One consolidated round of revisions",
];

const OFFER_EXCLUSIONS = [
  "Custom domain registration and paid hosting fees",
  "Backend functionality, databases, authentication, or admin panels",
  "Additional pages beyond the single-page portfolio scope",
  "Premium third-party plugins, paid APIs, stock assets, or copywriting",
];

const OFFER_FAQS: FaqItem[] = [
  {
    question: "Who is the ₹1,999 Starter Portfolio offer built for?",
    answer:
      "It is designed for students, developers, designers, freelancers, and independent professionals who need a crisp, credible one-page portfolio to showcase their skills and receive enquiries.",
  },
  {
    question: "What exactly is excluded from the ₹1,999 price?",
    answer:
      "Domain registration, paid hosting, backend features, databases, admin dashboards, premium third-party services, and additional pages are excluded unless separately agreed in writing.",
  },
  {
    question: "How long does it take to launch?",
    answer:
      "Once your bio, skills, project links/details, and contact preferences are submitted, the typical delivery window is 3–5 working days.",
  },
  {
    question: "Can I upgrade later to a Business Website or Custom App?",
    answer:
      "Yes. You can start with the one-page portfolio and later expand into a multi-page website, blog, admin panel, or full stack application whenever your needs grow.",
  },
  {
    question: "Does basic technical SEO guarantee Google rankings?",
    answer:
      "No. We set up clean semantic HTML, unique metadata, canonical tags, and sitemap configuration so your site is technically ready to be indexed, but search rankings cannot be guaranteed.",
  },
];

function formatOfferDate(dateString: string): string | null {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default async function NewYearOfferPage() {
  const settings = await getPublicSiteSettings();
  const offerActive = isOfferActive(settings);
  const priceLabel = formatINR(settings.offerPrice);
  const formattedEndDate = formatOfferDate(settings.offerEndDate);
  const whatsappUrl = buildWhatsAppUrl("offer", settings.whatsappNumber);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Promo Hero */}
        <section className="studio-ambient relative overflow-hidden border-b border-line">
          <div
            aria-hidden="true"
            className="studio-grid-lines pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black,transparent)]"
          />

          <Container className="relative z-10 py-14 sm:py-20 lg:py-24">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase transition-colors hover:text-gold-light"
            >
              <ArrowLeft className="size-3.5" />
              Back to Home
            </Link>

            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
              <Reveal>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-gold-soft px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-gold-light uppercase">
                  <Sparkles className="size-3.5 text-gold" />
                  <span>
                    {offerActive
                      ? "New Year 2027 Introductory Offer"
                      : "Campaign Closed"}
                  </span>
                </div>

                {offerActive ? (
                  <>
                    <h1 className="mt-6 text-[clamp(2.5rem,5.8vw,4.7rem)] leading-[1.0] font-semibold tracking-[-0.045em] text-ink">
                      Launch your portfolio
                      <span className="block font-serif font-medium italic text-gold-gradient">
                        starting at {priceLabel}.
                      </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-[1.8] text-ink-muted sm:text-[17px]">
                      Start 2027 with a clean, responsive one-page portfolio
                      designed and built by Ahmed Developers—with clearly defined
                      deliverables, WhatsApp enquiry integration, and basic
                      technical SEO.
                    </p>

                    {/* Live countdown — large tiles */}
                    <div className="mt-8 flex flex-col gap-3">
                      <p className="font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase">
                        {formattedEndDate
                          ? `Offer closes ${formattedEndDate} — time remaining`
                          : "Offer ends soon — time remaining"}
                      </p>
                      <OfferCountdown
                        endDate={new Date(settings.offerEndDate)}
                        size="large"
                      />
                    </div>

                    <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                      <a
                        href="#offer-enquiry"
                        className={cn(
                          buttonVariants({ variant: "gold", size: "lg" }),
                          "w-full sm:w-auto"
                        )}
                      >
                        Claim This Offer
                        <ArrowDownRight className="size-4" />
                      </a>

                      {whatsappUrl ? (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            buttonVariants({ variant: "outline", size: "lg" }),
                            "w-full sm:w-auto"
                          )}
                        >
                          <MessageCircle className="size-4 text-gold" />
                          Chat on WhatsApp
                        </a>
                      ) : (
                        <a
                          href={`mailto:${settings.contactEmail}`}
                          className={cn(
                            buttonVariants({ variant: "outline", size: "lg" }),
                            "w-full sm:w-auto"
                          )}
                        >
                          <Mail className="size-4 text-gold" />
                          Email Us Directly
                        </a>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <h1 className="mt-6 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.04] font-semibold tracking-[-0.04em] text-ink">
                      This seasonal campaign{" "}
                      <em className="font-serif font-medium italic text-gold-light">
                        has ended.
                      </em>
                    </h1>
                    <p className="mt-6 max-w-xl text-base leading-[1.8] text-ink-muted">
                      The New Year 2027 introductory promotion is currently
                      inactive. You can still reach out for current portfolio,
                      business website, or custom web application pricing.
                    </p>
                    <div className="mt-9 flex flex-wrap gap-3.5">
                      <Link
                        href="/#pricing"
                        className={buttonVariants({ variant: "gold", size: "lg" })}
                      >
                        View Current Packages
                        <ArrowUpRight className="size-4" />
                      </Link>
                      <Link
                        href="/#contact"
                        className={buttonVariants({
                          variant: "outline",
                          size: "lg",
                        })}
                      >
                        Request a Quote
                      </Link>
                    </div>
                  </>
                )}
              </Reveal>

              {/* Transparent Price Card */}
              <Reveal delay={0.12}>
                <div className="relative overflow-hidden rounded-xl border border-gold/50 bg-gradient-to-b from-[#1a1711] via-surface to-surface p-7 shadow-2xl sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent"
                  />

                  <p className="font-mono text-[10px] tracking-[0.16em] text-gold uppercase">
                    Starter Portfolio Scope
                  </p>
                  <div className="mt-4 flex items-baseline gap-2.5">
                    <span className="text-5xl font-semibold tracking-[-0.04em] text-gold-light">
                      {priceLabel}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      one-time build fee
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                    One-page portfolio website. Excludes domain, hosting,
                    backend features, premium services, and extra pages.
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-line pt-6">
                    {OFFER_DELIVERABLES.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink-secondary"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* Scope Clarity */}
        <Section>
          <SectionLabel index="01" label="Scope & Transparency" />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-xl border border-line bg-surface p-7 sm:p-8">
                <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink">
                  What&apos;s included
                </h2>
                <ul className="mt-6 space-y-3.5">
                  {OFFER_DELIVERABLES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-xl border border-line bg-elevated p-7 sm:p-8">
                <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-[-0.03em] text-ink">
                  <Info className="size-5 text-gold-dim" />
                  Excluded / quoted separately
                </h2>
                <ul className="mt-6 space-y-3.5">
                  {OFFER_EXCLUSIONS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted"
                    >
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-dim" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-7 border-t border-line pt-5 text-xs leading-relaxed text-ink-muted">
                  Need a custom domain connection, multi-page business site,
                  database, or admin dashboard? Mention it in the enquiry form
                  below for a clear, itemized quotation.
                </p>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* Offer FAQs */}
        <Faq items={OFFER_FAQS} index="02" label="Offer FAQ" id="offer-faq" />

        {/* Lead Capture Form */}
        <Section id="offer-enquiry">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <SectionLabel index="03" label="Reserve Your Slot" />
              <h2 className="mt-6 text-3xl leading-[1.05] font-semibold tracking-[-0.04em] text-ink sm:text-5xl">
                Ready to launch{" "}
                <em className="font-serif font-medium italic text-gold-light">
                  your portfolio?
                </em>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-[1.85] text-ink-muted sm:text-[15px]">
                Send your details below and we&apos;ll confirm availability,
                content checklist, and start date. No obligation until scope is
                agreed.
              </p>

              <div className="mt-8 space-y-3.5 border-t border-line pt-6 text-sm">
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="flex items-center gap-3 text-ink-secondary transition-colors hover:text-gold-light"
                >
                  <Mail className="size-4 text-gold" />
                  <span>{settings.contactEmail}</span>
                </a>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-ink-secondary transition-colors hover:text-gold-light"
                  >
                    <MessageCircle className="size-4 text-gold" />
                    <span>Message directly on WhatsApp</span>
                    <ArrowUpRight className="size-3.5 text-ink-muted" />
                  </a>
                ) : null}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <EnquiryForm
                source="new_year_2027_offer"
                defaultService="Portfolio Website"
                defaultBudget="₹1,999 (Starter Portfolio Offer)"
                compact
              />
            </Reveal>
          </div>
        </Section>
      </main>

      <Footer settings={settings} />
      <WhatsAppButton phoneNumber={settings.whatsappNumber} />
    </div>
  );
}
