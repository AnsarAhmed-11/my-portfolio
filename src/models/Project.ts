import mongoose, {
  Schema,
  type HydratedDocument,
  type Model,
} from "mongoose";

export const PROJECT_TONES = ["plum", "amber", "blue"] as const;
export type ProjectTone = (typeof PROJECT_TONES)[number];

export interface IProject {
  title: string;
  slug: string;
  description: string;
  category: string;
  technologies: string[];
  thumbnail?: string | null;
  gallery: string[];
  liveUrl?: string | null;
  githubUrl?: string | null;
  featured: boolean;
  published: boolean;
  order: number;
  tone: ProjectTone;
  monogram?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ProjectDocument = HydratedDocument<IProject>;

const ProjectSchema = new Schema<IProject>(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    slug: {
      type: String,
      required: [true, "Project slug is required"],
      trim: true,
      lowercase: true,
      unique: true,
      maxlength: [120, "Slug cannot exceed 120 characters"],
      match: [/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be URL-safe lowercase"],
    },
    description: {
      type: String,
      required: [true, "Project description is required"],
      trim: true,
      maxlength: [1200, "Description cannot exceed 1200 characters"],
    },
    category: {
      type: String,
      required: [true, "Project category is required"],
      trim: true,
      maxlength: [60, "Category cannot exceed 60 characters"],
    },
    technologies: {
      type: [String],
      default: [],
    },
    thumbnail: {
      type: String,
      trim: true,
      default: null,
    },
    gallery: {
      type: [String],
      default: [],
    },
    liveUrl: {
      type: String,
      trim: true,
      default: null,
    },
    githubUrl: {
      type: String,
      trim: true,
      default: null,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    published: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
    tone: {
      type: String,
      enum: PROJECT_TONES,
      default: "amber",
    },
    monogram: {
      type: String,
      trim: true,
      maxlength: [4, "Monogram cannot exceed 4 characters"],
      default: "",
    },
  },
  {
    timestamps: true,
    collection: "projects",
  }
);

ProjectSchema.index({ published: 1, featured: -1, order: 1, createdAt: -1 });

export const Project: Model<IProject> =
  (mongoose.models.Project as Model<IProject> | undefined) ??
  mongoose.model<IProject>("Project", ProjectSchema);
