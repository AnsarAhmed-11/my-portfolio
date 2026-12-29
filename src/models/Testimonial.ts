import mongoose, {
  Schema,
  type HydratedDocument,
  type Model,
} from "mongoose";

export interface ITestimonial {
  clientName: string;
  designation?: string;
  company?: string;
  feedback: string;
  rating?: number;
  approved: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type TestimonialDocument = HydratedDocument<ITestimonial>;

const TestimonialSchema = new Schema<ITestimonial>(
  {
    clientName: {
      type: String,
      required: [true, "Client name is required"],
      trim: true,
      maxlength: [100, "Client name cannot exceed 100 characters"],
    },
    designation: {
      type: String,
      trim: true,
      maxlength: [100, "Designation cannot exceed 100 characters"],
      default: "",
    },
    company: {
      type: String,
      trim: true,
      maxlength: [120, "Company cannot exceed 120 characters"],
      default: "",
    },
    feedback: {
      type: String,
      required: [true, "Client feedback is required"],
      trim: true,
      maxlength: [1500, "Feedback cannot exceed 1500 characters"],
    },
    rating: {
      type: Number,
      min: [1, "Rating must be at least 1"],
      max: [5, "Rating cannot exceed 5"],
      default: undefined,
    },
    approved: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    collection: "testimonials",
  }
);

TestimonialSchema.index({ approved: 1, createdAt: -1 });

export const Testimonial: Model<ITestimonial> =
  (mongoose.models.Testimonial as Model<ITestimonial> | undefined) ??
  mongoose.model<ITestimonial>("Testimonial", TestimonialSchema);
