import { z } from "zod";

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address.")
    .max(150, "Email must be 150 characters or fewer."),
  phone: z
    .string()
    .trim()
    .max(25, "Phone number must be 25 characters or fewer.")
    .refine(
      (val) => val === "" || /^[+\d\s\-()]{7,25}$/.test(val),
      "Please enter a valid phone or WhatsApp number."
    )
    .optional()
    .default(""),
  businessName: z
    .string()
    .trim()
    .max(120, "Business name must be 120 characters or fewer.")
    .optional()
    .default(""),
  service: z
    .string()
    .trim()
    .min(2, "Please select a website type or service.")
    .max(100, "Service must be 100 characters or fewer."),
  budget: z
    .string()
    .trim()
    .max(80, "Budget value must be 80 characters or fewer.")
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your project (min 10 characters).")
    .max(2500, "Message must be 2,500 characters or fewer."),
  source: z
    .string()
    .trim()
    .max(80)
    .regex(/^[a-zA-Z0-9_-]+$/)
    .optional()
    .default("homepage_contact"),
  // Honeypot field — legitimate users never fill this in
  website: z.string().max(200).optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function getFirstValidationError(error: z.ZodError): string {
  const firstIssue = error.issues[0];
  return firstIssue?.message ?? "Please check your enquiry details and try again.";
}
