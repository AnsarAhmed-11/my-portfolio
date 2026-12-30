import { z } from "zod";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { getPublicSiteSettings } from "@/lib/public-data";
import type { PublicSiteSettings } from "@/lib/site-config";
import { SiteSettings } from "@/models";
import { AVAILABILITY_STATUSES } from "@/models/SiteSettings";

const optionalSocialUrlSchema = z
  .string()
  .trim()
  .max(300, "Social URL must be 300 characters or fewer.")
  .refine(
    (val) => val === "" || val.startsWith("https://") || val.startsWith("http://"),
    "Social link must start with https:// or http://"
  )
  .optional()
  .default("");

export const siteSettingsUpdateSchema = z
  .object({
    brandName: z
      .string()
      .trim()
      .min(2, "Brand name must be at least 2 characters.")
      .max(100, "Brand name must be 100 characters or fewer."),
    contactEmail: z
      .string()
      .trim()
      .toLowerCase()
      .email("Please enter a valid contact email address.")
      .max(150, "Email must be 150 characters or fewer."),
    whatsappNumber: z
      .string()
      .trim()
      .max(25, "WhatsApp number must be 25 characters or fewer.")
      .refine(
        (val) => val === "" || /^[+\d\s\-()]{7,25}$/.test(val),
        "Please enter a valid WhatsApp number (with country code)."
      )
      .optional()
      .default(""),
    socialLinks: z
      .object({
        github: optionalSocialUrlSchema,
        linkedin: optionalSocialUrlSchema,
        instagram: optionalSocialUrlSchema,
        x: optionalSocialUrlSchema,
      })
      .optional()
      .default({ github: "", linkedin: "", instagram: "", x: "" }),
    availabilityStatus: z.enum(AVAILABILITY_STATUSES).default("available"),
    availabilityText: z
      .string()
      .trim()
      .min(2, "Availability text must be at least 2 characters.")
      .max(120, "Availability text must be 120 characters or fewer."),
    offerEnabled: z.boolean(),
    offerLabel: z
      .string()
      .trim()
      .min(2, "Offer label must be at least 2 characters.")
      .max(80, "Offer label must be 80 characters or fewer."),
    offerPrice: z.coerce
      .number()
      .min(0, "Offer price must be 0 or greater.")
      .max(10000000, "Offer price is too large."),
    offerStartDate: z.string().refine((val) => !Number.isNaN(new Date(val).getTime()), {
      message: "Invalid offer start date.",
    }),
    offerEndDate: z.string().refine((val) => !Number.isNaN(new Date(val).getTime()), {
      message: "Invalid offer end date.",
    }),
    seoTitle: z
      .string()
      .trim()
      .min(5, "SEO title must be at least 5 characters.")
      .max(120, "SEO title must be 120 characters or fewer."),
    seoDescription: z
      .string()
      .trim()
      .min(10, "SEO description must be at least 10 characters.")
      .max(320, "SEO description must be 320 characters or fewer."),
  })
  .refine(
    (data) =>
      new Date(data.offerEndDate).getTime() >=
      new Date(data.offerStartDate).getTime(),
    {
      message: "Offer end date must be on or after the start date.",
      path: ["offerEndDate"],
    }
  );

export type SiteSettingsInput = z.infer<typeof siteSettingsUpdateSchema>;

export async function getAdminSiteSettings(): Promise<{
  settings: PublicSiteSettings;
  databaseConfigured: boolean;
}> {
  const settings = await getPublicSiteSettings();
  return {
    settings,
    databaseConfigured: isDatabaseConfigured(),
  };
}

export async function updateAdminSiteSettings(
  input: SiteSettingsInput
): Promise<PublicSiteSettings> {
  await connectToDatabase();

  const updated = await SiteSettings.findOneAndUpdate(
    { key: "default" },
    {
      $set: {
        brandName: input.brandName,
        contactEmail: input.contactEmail,
        whatsappNumber: input.whatsappNumber,
        socialLinks: input.socialLinks,
        availabilityStatus: input.availabilityStatus,
        availabilityText: input.availabilityText,
        offerEnabled: input.offerEnabled,
        offerLabel: input.offerLabel,
        offerPrice: input.offerPrice,
        offerStartDate: new Date(input.offerStartDate),
        offerEndDate: new Date(input.offerEndDate),
        seoTitle: input.seoTitle,
        seoDescription: input.seoDescription,
      },
      $setOnInsert: { key: "default" },
    },
    { new: true, upsert: true, runValidators: true }
  ).lean();

  return {
    brandName: updated.brandName,
    contactEmail: updated.contactEmail,
    whatsappNumber: updated.whatsappNumber,
    socialLinks: {
      github: updated.socialLinks?.github ?? "",
      linkedin: updated.socialLinks?.linkedin ?? "",
      instagram: updated.socialLinks?.instagram ?? "",
      x: updated.socialLinks?.x ?? "",
    },
    availabilityStatus: updated.availabilityStatus ?? "available",
    availabilityText: updated.availabilityText ?? "Available for new projects",
    offerEnabled: Boolean(updated.offerEnabled),
    offerLabel: updated.offerLabel ?? "New Year 2027 Special",
    offerStartDate: new Date(updated.offerStartDate).toISOString(),
    offerEndDate: new Date(updated.offerEndDate).toISOString(),
    offerPrice: updated.offerPrice,
    seoTitle: updated.seoTitle ?? input.seoTitle,
    seoDescription: updated.seoDescription ?? input.seoDescription,
  };
}
