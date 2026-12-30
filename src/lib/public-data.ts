import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import {
  DEFAULT_PUBLIC_SETTINGS,
  type PublicSiteSettings,
} from "@/lib/site-config";
import {
  projects as staticProjects,
  type ProjectItem,
  type TestimonialItem,
} from "@/data/portfolio";
import { Project, SiteSettings, Testimonial } from "@/models";

function deriveMonogram(title: string): string {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return title.slice(0, 2).toUpperCase();
}

export async function getPublishedProjects(options?: {
  featuredOnly?: boolean;
}): Promise<ProjectItem[]> {
  const fallback = options?.featuredOnly
    ? staticProjects.filter((p) => p.featured)
    : staticProjects;

  if (!isDatabaseConfigured()) {
    return fallback;
  }

  try {
    await connectToDatabase();
    const filter = options?.featuredOnly
      ? { published: true, featured: true }
      : { published: true };

    const docs = await Project.find(filter)
      .sort({ featured: -1, order: 1, createdAt: -1 })
      .select(
        "title slug description category technologies thumbnail gallery liveUrl githubUrl featured published tone monogram"
      )
      .lean();

    if (!docs || docs.length === 0) {
      return fallback;
    }

    return docs.map((doc, idx) => ({
      number: String(idx + 1).padStart(2, "0"),
      slug: doc.slug,
      title: doc.title,
      category: doc.category,
      description: doc.description,
      technologies: doc.technologies ?? [],
      thumbnail: doc.thumbnail || null,
      gallery: doc.gallery ?? [],
      liveUrl: doc.liveUrl || null,
      githubUrl: doc.githubUrl || null,
      featured: Boolean(doc.featured),
      published: Boolean(doc.published),
      tone: doc.tone ?? "amber",
      monogram: doc.monogram || deriveMonogram(doc.title),
    }));
  } catch (error) {
    console.error("[getPublishedProjects] Falling back to static data:", error);
    return fallback;
  }
}

export async function getApprovedTestimonials(): Promise<TestimonialItem[]> {
  if (!isDatabaseConfigured()) {
    return [];
  }

  try {
    await connectToDatabase();
    const docs = await Testimonial.find({ approved: true })
      .sort({ createdAt: -1 })
      .select("clientName designation company feedback rating")
      .lean();

    return docs.map((doc) => ({
      id: String(doc._id),
      clientName: doc.clientName,
      designation: doc.designation || undefined,
      company: doc.company || undefined,
      feedback: doc.feedback,
      rating: typeof doc.rating === "number" ? doc.rating : undefined,
    }));
  } catch (error) {
    console.error("[getApprovedTestimonials] Unable to load testimonials:", error);
    return [];
  }
}

export async function getPublicSiteSettings(): Promise<PublicSiteSettings> {
  if (!isDatabaseConfigured()) {
    return DEFAULT_PUBLIC_SETTINGS;
  }

  try {
    await connectToDatabase();
    const doc = await SiteSettings.findOne({ key: "default" })
      .select(
        "brandName contactEmail whatsappNumber socialLinks availabilityStatus availabilityText offerEnabled offerLabel offerStartDate offerEndDate offerPrice seoTitle seoDescription"
      )
      .lean();

    if (!doc) {
      return DEFAULT_PUBLIC_SETTINGS;
    }

    return {
      brandName: doc.brandName || DEFAULT_PUBLIC_SETTINGS.brandName,
      contactEmail: doc.contactEmail || DEFAULT_PUBLIC_SETTINGS.contactEmail,
      whatsappNumber:
        doc.whatsappNumber || DEFAULT_PUBLIC_SETTINGS.whatsappNumber,
      socialLinks: {
        github:
          doc.socialLinks?.github || DEFAULT_PUBLIC_SETTINGS.socialLinks.github,
        linkedin:
          doc.socialLinks?.linkedin ||
          DEFAULT_PUBLIC_SETTINGS.socialLinks.linkedin,
        instagram:
          doc.socialLinks?.instagram ||
          DEFAULT_PUBLIC_SETTINGS.socialLinks.instagram,
        x: doc.socialLinks?.x || DEFAULT_PUBLIC_SETTINGS.socialLinks.x,
      },
      availabilityStatus:
        doc.availabilityStatus ?? DEFAULT_PUBLIC_SETTINGS.availabilityStatus,
      availabilityText:
        doc.availabilityText || DEFAULT_PUBLIC_SETTINGS.availabilityText,
      offerEnabled:
        typeof doc.offerEnabled === "boolean"
          ? doc.offerEnabled
          : DEFAULT_PUBLIC_SETTINGS.offerEnabled,
      offerLabel: doc.offerLabel || DEFAULT_PUBLIC_SETTINGS.offerLabel,
      offerStartDate: doc.offerStartDate
        ? new Date(doc.offerStartDate).toISOString()
        : DEFAULT_PUBLIC_SETTINGS.offerStartDate,
      offerEndDate: doc.offerEndDate
        ? new Date(doc.offerEndDate).toISOString()
        : DEFAULT_PUBLIC_SETTINGS.offerEndDate,
      offerPrice:
        typeof doc.offerPrice === "number"
          ? doc.offerPrice
          : DEFAULT_PUBLIC_SETTINGS.offerPrice,
      seoTitle: doc.seoTitle || DEFAULT_PUBLIC_SETTINGS.seoTitle,
      seoDescription:
        doc.seoDescription || DEFAULT_PUBLIC_SETTINGS.seoDescription,
    };
  } catch (error) {
    console.error(
      "[getPublicSiteSettings] Falling back to default settings:",
      error
    );
    return DEFAULT_PUBLIC_SETTINGS;
  }
}
