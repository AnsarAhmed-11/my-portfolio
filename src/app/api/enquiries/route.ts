import { NextResponse } from "next/server";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { sendEnquiryNotification } from "@/lib/email";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { enquirySchema, getFirstValidationError } from "@/lib/validation";
import { Enquiry } from "@/models";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const rate = await checkRateLimit(`enquiries:${clientIp}`, {
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      {
        error:
          "Too many enquiries submitted recently. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please submit valid JSON." },
      { status: 400 }
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: getFirstValidationError(parsed.error),
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  // Honeypot trap: quietly accept bot submissions without storing or emailing.
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json(
      {
        ok: true,
        emailSent: false,
        message: "Thank you. Your enquiry has been received.",
      },
      { status: 201 }
    );
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Enquiry storage is not configured on the server yet. Please email ahmeddevelopers01@gmail.com directly.",
      },
      { status: 503 }
    );
  }

  try {
    await connectToDatabase();

    const enquiry = await Enquiry.create({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      businessName: parsed.data.businessName,
      service: parsed.data.service,
      budget: parsed.data.budget,
      message: parsed.data.message,
      source: parsed.data.source,
      status: "new",
      emailNotificationSent: false,
    });

    const enquiryId = String(enquiry._id);
    const emailResult = await sendEnquiryNotification({
      ...parsed.data,
      id: enquiryId,
    });

    if (emailResult.sent) {
      await Enquiry.updateOne(
        { _id: enquiry._id },
        { $set: { emailNotificationSent: true } }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        id: enquiryId,
        emailSent: emailResult.sent,
        message: emailResult.sent
          ? "Thank you! Your enquiry has been saved and our team has been notified by email."
          : "Your enquiry has been saved successfully. Email notification could not be sent right now, so feel free to email or WhatsApp us if urgent.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/enquiries] Failed to process enquiry:", error);
    return NextResponse.json(
      {
        error: "Unable to save your enquiry right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
