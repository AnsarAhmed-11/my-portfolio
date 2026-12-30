import { z } from "zod";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { Project, PROJECT_TONES, type ProjectTone } from "@/models";

export interface AdminProject {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  technologies: string[];
  thumbnail: string | null;
  gallery: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
  published: boolean;
  order: number;
  tone: ProjectTone;
  monogram: string;
  createdAt: string;
  updatedAt: string;
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 100);
}

const optionalUrlSchema = z
  .union([
    z
      .string()
      .trim()
      .max(500, "URL must be 500 characters or fewer.")
      .refine(
        (val) =>
          val === "" ||
          val.startsWith("https://") ||
          val.startsWith("http://") ||
          val.startsWith("/"),
        "URL must start with https://, http://, or /"
      ),
    z.null(),
  ])
  .optional()
  .transform((val) => (val && val.trim().length > 0 ? val.trim() : null));

export const projectInputSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Project title must be at least 2 characters.")
    .max(100, "Project title must be 100 characters or fewer."),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .max(120, "Slug must be 120 characters or fewer.")
    .refine(
      (val) => val === "" || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(val),
      "Slug must contain only lowercase letters, numbers, and hyphens."
    )
    .optional()
    .default(""),
  description: z
    .string()
    .trim()
    .min(10, "Project description must be at least 10 characters.")
    .max(1200, "Project description must be 1,200 characters or fewer."),
  category: z
    .string()
    .trim()
    .min(2, "Category must be at least 2 characters.")
    .max(60, "Category must be 60 characters or fewer."),
  technologies: z
    .array(z.string().trim().min(1).max(40))
    .max(20, "Maximum 20 technologies allowed.")
    .optional()
    .default([]),
  thumbnail: optionalUrlSchema,
  gallery: z
    .array(
      z
        .string()
        .trim()
        .max(500)
        .refine(
          (val) =>
            val.startsWith("https://") ||
            val.startsWith("http://") ||
            val.startsWith("/"),
          "Gallery URLs must start with https://, http://, or /"
        )
    )
    .max(10, "Maximum 10 gallery images allowed.")
    .optional()
    .default([]),
  liveUrl: optionalUrlSchema,
  githubUrl: optionalUrlSchema,
  featured: z.boolean().optional().default(false),
  published: z.boolean().optional().default(false),
  order: z.coerce
    .number()
    .int()
    .min(0, "Order must be 0 or greater.")
    .max(9999, "Order must be 9999 or fewer.")
    .optional()
    .default(0),
  tone: z.enum(PROJECT_TONES).optional().default("amber"),
  monogram: z
    .string()
    .trim()
    .max(4, "Monogram must be 4 characters or fewer.")
    .optional()
    .default(""),
});

export const projectUpdateSchema = projectInputSchema.partial();

function toIsoString(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString();
  }
  if (typeof value === "string" || typeof value === "number") {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) return parsed.toISOString();
  }
  return new Date(0).toISOString();
}

export function serializeAdminProject(doc: {
  _id: unknown;
  title: string;
  slug: string;
  description: string;
  category: string;
  technologies?: string[];
  thumbnail?: string | null;
  gallery?: string[];
  liveUrl?: string | null;
  githubUrl?: string | null;
  featured?: boolean;
  published?: boolean;
  order?: number;
  tone?: ProjectTone;
  monogram?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}): AdminProject {
  return {
    id: String(doc._id),
    title: doc.title,
    slug: doc.slug,
    description: doc.description,
    category: doc.category,
    technologies: doc.technologies ?? [],
    thumbnail: doc.thumbnail ?? null,
    gallery: doc.gallery ?? [],
    liveUrl: doc.liveUrl ?? null,
    githubUrl: doc.githubUrl ?? null,
    featured: Boolean(doc.featured),
    published: Boolean(doc.published),
    order: typeof doc.order === "number" ? doc.order : 0,
    tone: doc.tone ?? "amber",
    monogram: doc.monogram ?? "",
    createdAt: toIsoString(doc.createdAt),
    updatedAt: toIsoString(doc.updatedAt),
  };
}

export async function listAdminProjects(): Promise<{
  projects: AdminProject[];
  databaseConfigured: boolean;
}> {
  if (!isDatabaseConfigured()) {
    return { projects: [], databaseConfigured: false };
  }

  await connectToDatabase();
  const docs = await Project.find({})
    .sort({ order: 1, featured: -1, createdAt: -1 })
    .lean();

  return {
    projects: docs.map(serializeAdminProject),
    databaseConfigured: true,
  };
}
