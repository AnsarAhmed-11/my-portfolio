export type WhatsAppPreset =
  | "general"
  | "portfolio"
  | "business"
  | "ecommerce"
  | "custom"
  | "offer";

export type AvailabilityStatus = "available" | "limited" | "booked";

export interface PublicSiteSettings {
  brandName: string;
  contactEmail: string;
  whatsappNumber: string;
  socialLinks: {
    github: string;
    linkedin: string;
    instagram?: string;
    x?: string;
  };
  availabilityStatus: AvailabilityStatus;
  availabilityText: string;
  offerEnabled: boolean;
  offerLabel: string;
  offerStartDate: string;
  offerEndDate: string;
  offerPrice: number;
  seoTitle: string;
  seoDescription: string;
}

export const SITE_CONFIG = {
  name: "Ahmed Developers",
  shortName: "AHMED DEV",
  monogram: "A",
  tagline: "Digital Studio & Full Stack Web Development",
  description:
    "Ahmed Developers builds fast, refined websites, e-commerce stores, and full stack web applications with Next.js and the MERN stack.",
  url: "https://ahmeddevelopers.vercel.app",
  email: "ahmeddevelopers01@gmail.com",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
    /\D/g,
    ""
  ),
  socialLinks: {
    github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
    x: process.env.NEXT_PUBLIC_X_URL ?? "",
  },
  offer: {
    enabled: process.env.NEXT_PUBLIC_OFFER_ENABLED !== "false",
    label: "New Year 2027 Special",
    startDate:
      process.env.NEXT_PUBLIC_OFFER_START_DATE ?? "2026-12-20T00:00:00+05:30",
    endDate:
      process.env.NEXT_PUBLIC_OFFER_END_DATE ?? "2027-01-31T23:59:59+05:30",
    price: Number(process.env.NEXT_PUBLIC_OFFER_PRICE ?? 1999),
  },
} as const;

export const WHATSAPP_MESSAGES: Record<WhatsAppPreset, string> = {
  general:
    "Hi Ahmed Developers, I'd like to discuss a website project. Could we talk about my requirements?",
  portfolio:
    "Hi Ahmed Developers, I'm interested in the Starter Portfolio Website package (₹1,999). Please share the next steps.",
  business:
    "Hi Ahmed Developers, I'd like a custom quote for a Business Website.",
  ecommerce:
    "Hi Ahmed Developers, I'd like to discuss an E-commerce Website project.",
  custom:
    "Hi Ahmed Developers, I'd like a quote for a Custom Full Stack Web Application.",
  offer:
    "Hi Ahmed Developers, I saw the New Year 2027 Portfolio Website offer (₹1,999). I'd like to book a slot.",
};

export function sanitizePhoneNumber(raw: string): string {
  return raw.replace(/\D/g, "");
}

export function buildWhatsAppUrl(
  preset: WhatsAppPreset = "general",
  numberOverride?: string,
  customMessage?: string
): string | null {
  const digits = sanitizePhoneNumber(numberOverride ?? SITE_CONFIG.whatsappNumber);
  if (!digits || digits.length < 10) return null;
  const text = encodeURIComponent(customMessage ?? WHATSAPP_MESSAGES[preset]);
  return `https://wa.me/${digits}?text=${text}`;
}

export function isOfferActive(
  settings?: Pick<
    PublicSiteSettings,
    "offerEnabled" | "offerStartDate" | "offerEndDate"
  >,
  now: Date = new Date()
): boolean {
  const enabled = settings?.offerEnabled ?? SITE_CONFIG.offer.enabled;
  if (!enabled) return false;

  const start = new Date(
    settings?.offerStartDate ?? SITE_CONFIG.offer.startDate
  ).getTime();
  const end = new Date(
    settings?.offerEndDate ?? SITE_CONFIG.offer.endDate
  ).getTime();
  const current = now.getTime();

  if (Number.isNaN(start) || Number.isNaN(end)) return enabled;
  return current >= start && current <= end;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export const DEFAULT_PUBLIC_SETTINGS: PublicSiteSettings = {
  brandName: SITE_CONFIG.name,
  contactEmail: SITE_CONFIG.email,
  whatsappNumber: SITE_CONFIG.whatsappNumber,
  socialLinks: {
    github: SITE_CONFIG.socialLinks.github,
    linkedin: SITE_CONFIG.socialLinks.linkedin,
    instagram: SITE_CONFIG.socialLinks.instagram,
    x: SITE_CONFIG.socialLinks.x,
  },
  availabilityStatus: "available",
  availabilityText: "Available for new projects",
  offerEnabled: SITE_CONFIG.offer.enabled,
  offerLabel: SITE_CONFIG.offer.label,
  offerStartDate: SITE_CONFIG.offer.startDate,
  offerEndDate: SITE_CONFIG.offer.endDate,
  offerPrice: SITE_CONFIG.offer.price,
  seoTitle: `${SITE_CONFIG.name} — Web Development Studio & Full Stack Portfolio`,
  seoDescription: SITE_CONFIG.description,
};
