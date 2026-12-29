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

export interface ISiteSettings {
  key: string;
  brandName: string;
  contactEmail: string;
  whatsappNumber: string;
  socialLinks: ISocialLinks;
  offerEnabled: boolean;
  offerStartDate: Date;
  offerEndDate: Date;
  offerPrice: number;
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
    offerEnabled: {
      type: Boolean,
      default: true,
    },
    offerStartDate: {
      type: Date,
      required: true,
      default: () => new Date("2026-12-20T00:00:00+05:30"),
    },
    offerEndDate: {
      type: Date,
      required: true,
      default: () => new Date("2027-01-31T23:59:59+05:30"),
    },
    offerPrice: {
      type: Number,
      required: true,
      min: 0,
      default: 1999,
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
