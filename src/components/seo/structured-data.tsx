import type { PublicSiteSettings } from "@/lib/site-config";
import { SITE_CONFIG } from "@/lib/site-config";

export function StructuredData({ settings }: { settings?: PublicSiteSettings }) {
  const name = settings?.brandName || SITE_CONFIG.name;
  const email = settings?.contactEmail || SITE_CONFIG.email;
  const description = settings?.seoDescription || SITE_CONFIG.description;
  const socialLinks = settings?.socialLinks ?? SITE_CONFIG.socialLinks;
  const sameAs = [
    socialLinks.github,
    socialLinks.linkedin,
    socialLinks.instagram,
    socialLinks.x,
  ].filter((url): url is string => Boolean(url && url.trim().length > 0));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.url}/#organization`,
        name,
        url: SITE_CONFIG.url,
        email,
        description,
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_CONFIG.url}/#service`,
        name,
        url: SITE_CONFIG.url,
        email,
        description,
        serviceType: [
          "Portfolio Website Development",
          "Business Website Development",
          "E-commerce Development",
          "Full Stack Web Applications",
          "Admin Dashboard Development",
          "API Development and Integration",
          "Website Optimization",
        ],
        parentOrganization: {
          "@id": `${SITE_CONFIG.url}/#organization`,
        },
        areaServed: "Worldwide",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.url}/#website`,
        url: SITE_CONFIG.url,
        name,
        description: SITE_CONFIG.description,
        publisher: {
          "@id": `${SITE_CONFIG.url}/#organization`,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replaceAll("<", "\\u003c"),
      }}
    />
  );
}
