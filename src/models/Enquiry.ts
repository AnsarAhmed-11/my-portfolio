import mongoose, {
  Schema,
  type HydratedDocument,
  type Model,
} from "mongoose";

export const ENQUIRY_STATUSES = [
  "new",
  "contacted",
  "quoted",
  "closed",
  "archived",
] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export interface IEnquiry {
  name: string;
  email: string;
  phone?: string;
  businessName?: string;
  service: string;
  budget?: string;
  message: string;
  source: string;
  status: EnquiryStatus;
  emailNotificationSent: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type EnquiryDocument = HydratedDocument<IEnquiry>;

const EnquirySchema = new Schema<IEnquiry>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      maxlength: [150, "Email cannot exceed 150 characters"],
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address"],
    },
    phone: {
      type: String,
      trim: true,
      maxlength: [25, "Phone number cannot exceed 25 characters"],
      default: "",
    },
    businessName: {
      type: String,
      trim: true,
      maxlength: [120, "Business name cannot exceed 120 characters"],
      default: "",
    },
    service: {
      type: String,
      required: [true, "Service / website type is required"],
      trim: true,
      maxlength: [100, "Service cannot exceed 100 characters"],
    },
    budget: {
      type: String,
      trim: true,
      maxlength: [80, "Budget cannot exceed 80 characters"],
      default: "",
    },
    message: {
      type: String,
      required: [true, "Project requirements are required"],
      trim: true,
      maxlength: [2500, "Message cannot exceed 2500 characters"],
    },
    source: {
      type: String,
      trim: true,
      maxlength: [80, "Source cannot exceed 80 characters"],
      default: "homepage_contact",
    },
    status: {
      type: String,
      enum: ENQUIRY_STATUSES,
      default: "new",
    },
    emailNotificationSent: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    collection: "enquiries",
  }
);

EnquirySchema.index({ createdAt: -1 });
EnquirySchema.index({ status: 1, createdAt: -1 });
EnquirySchema.index({ email: 1, createdAt: -1 });

export const Enquiry: Model<IEnquiry> =
  (mongoose.models.Enquiry as Model<IEnquiry> | undefined) ??
  mongoose.model<IEnquiry>("Enquiry", EnquirySchema);
