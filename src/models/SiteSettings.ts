import mongoose, {
  Schema,
  type HydratedDocument,
  type Model,
} from "mongoose";

export interface ISocialLinks {
  github?: string;
  linkedin?: string;
  instagram?: string;
  x?: string;
}

export const AVAILABILITY_STATUSES = ["available", "limited", "booked"] as const;
export type AvailabilityStatus = (typeof AVAILABILITY_STATUSES)[number];

export interface ISiteSettings {
  key: string;
  brandName: string;
  contactEmail: string;
  whatsappNumber: string;
  socialLinks: ISocialLinks;
  availabilityStatus: AvailabilityStatus;
  availabilityText: string;
  offerEnabled: boolean;
  offerLabel: string;
  offerStartDate: Date;
  offerEndDate: Date;
  offerPrice: number;
  seoTitle: string;
  seoDescription: string;
  createdAt: Date;
  updatedAt: Date;
}

export type SiteSettingsDocument = HydratedDocument<ISiteSettings>;

const SocialLinksSchema = new Schema<ISocialLinks>(
  {
    github: { type: String, trim: true, default: "" },
    linkedin: { type: String, trim: true, default: "" },
    instagram: { type: String, trim: true, default: "" },
    x: { type: String, trim: true, default: "" },
  },
  { _id: false }
);

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      default: "default",
      immutable: true,
    },
    brandName: {
      type: String,
      required: true,
      trim: true,
      default: "Ahmed Developers",
      maxlength: 100,
    },
    contactEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      default: "ahmeddevelopers01@gmail.com",
      maxlength: 150,
    },
    whatsappNumber: {
      type: String,
      trim: true,
      default: "",
      maxlength: 25,
    },
    socialLinks: {
      type: SocialLinksSchema,
      default: () => ({}),
    },
    availabilityStatus: {
      type: String,
      enum: AVAILABILITY_STATUSES,
      default: "available",
    },
    availabilityText: {
      type: String,
      trim: true,
      default: "Available for new projects",
      maxlength: 120,
    },
    offerEnabled: {
      type: Boolean,
      default: true,
    },
    offerLabel: {
      type: String,
      trim: true,
      default: "New Year 2027 Special",
      maxlength: 80,
    },
    offerStartDate: {
      type: Date,
      required: true,
      default: () => new Date("2026-12-20T00:00:00+05:30"),
    },
    offerEndDate: {
      type: Date,
      required: true,
      default: () => new Date("2027-01-15T23:59:59+05:30"),
    },
    offerPrice: {
      type: Number,
      required: true,
      min: 0,
      default: 1999,
    },
    seoTitle: {
      type: String,
      trim: true,
      default: "Ahmed Developers — Web Development Studio & Full Stack Portfolio",
      maxlength: 120,
    },
    seoDescription: {
      type: String,
      trim: true,
      default:
        "Ahmed Developers builds fast, refined websites, e-commerce stores, and full stack web applications with Next.js and the MERN stack.",
      maxlength: 320,
    },
  },
  {
    timestamps: true,
    collection: "site_settings",
  }
);

export const SiteSettings: Model<ISiteSettings> =
  (mongoose.models.SiteSettings as Model<ISiteSettings> | undefined) ??
  mongoose.model<ISiteSettings>("SiteSettings", SiteSettingsSchema);
