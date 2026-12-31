import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { StructuredData } from "@/components/seo/structured-data";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Pricing } from "@/components/sections/pricing";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { OfferBanner } from "@/components/sections/offer-banner";
import { faqs } from "@/data/portfolio";
import { isOfferActive, SITE_CONFIG } from "@/lib/site-config";
import {
  getApprovedTestimonials,
  getPublicSiteSettings,
  getPublishedProjects,
} from "@/lib/public-data";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getPublicSiteSettings();
  const title = settings.seoTitle || `${SITE_CONFIG.name} — Web Development Studio & Full Stack Portfolio`;
  const description = settings.seoDescription || SITE_CONFIG.description;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: SITE_CONFIG.url,
      siteName: settings.brandName || SITE_CONFIG.name,
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

const CAPABILITIES = [
  "Portfolio Websites",
  "Business Websites",
  "E-commerce Storefronts",
  "Full Stack Applications",
  "Admin Dashboards",
  "REST APIs & Integrations",
  "Technical SEO Basics",
];

export default async function HomePage() {
  const [settings, projectList, testimonialList] = await Promise.all([
    getPublicSiteSettings(),
    getPublishedProjects({ featuredOnly: true }),
    getApprovedTestimonials(),
  ]);
  const offerActive = isOfferActive(settings);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <StructuredData settings={settings} />
      <AnnouncementBar
        active={offerActive}
        offerPrice={settings.offerPrice}
        label={settings.offerLabel}
        offerKey={settings.offerEndDate}
        offerEndDate={settings.offerEndDate}
      />
      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero settings={settings} />

        <div
          aria-label="Core capabilities"
          className="overflow-hidden border-b border-line bg-elevated/60 py-4"
        >
          <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap font-mono text-[11px] tracking-[0.18em] text-ink-muted uppercase">
            {[...CAPABILITIES, ...CAPABILITIES].map((label, idx) => (
              <span key={`${label}-${idx}`} className="inline-flex items-center gap-10">
                <span>{label}</span>
                <span className="text-gold" aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </div>
        </div>

        <About />
        {offerActive ? (
          <OfferBanner
            offerPrice={settings.offerPrice}
            offerLabel={settings.offerLabel}
            offerEndDate={settings.offerEndDate}
          />
        ) : null}
        <Services />
        <Skills />
        <Projects items={projectList} />
        <Pricing offerActive={offerActive} />
        <Testimonials items={testimonialList} />
        <Faq items={faqs} />
        <Contact settings={settings} />
      </main>

      <Footer settings={settings} />
      <WhatsAppButton phoneNumber={settings.whatsappNumber} />
    </div>
  );
}
