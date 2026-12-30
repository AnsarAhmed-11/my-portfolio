import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { serializeEnquiry } from "@/lib/admin-enquiries";
import { sendEnquiryNotification } from "@/lib/email";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { Enquiry } from "@/models";

export const runtime = "nodejs";

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid application ID." }, { status: 400 });
  }

  try {
    await connectToDatabase();
    const doc = await Enquiry.findById(id);
    if (!doc) {
      return NextResponse.json(
        { error: "Application not found." },
        { status: 404 }
      );
    }

    const emailResult = await sendEnquiryNotification({
      id: String(doc._id),
      name: doc.name,
      email: doc.email,
      phone: doc.phone ?? "",
      businessName: doc.businessName ?? "",
      service: doc.service,
      budget: doc.budget ?? "",
      message: doc.message,
      source: doc.source ?? "homepage_contact",
      website: "",
    });

    if (!emailResult.sent) {
      return NextResponse.json(
        {
          error:
            emailResult.reason ?? "Failed to send notification email.",
        },
        { status: 502 }
      );
    }

    doc.emailNotificationSent = true;
    await doc.save();

    return NextResponse.json({
      ok: true,
      enquiry: serializeEnquiry(doc.toObject()),
    });
  } catch (error) {
    console.error("[POST /api/admin/enquiries/[id]/notify] Failed:", error);
    return NextResponse.json(
      { error: "Unable to send email notification." },
      { status: 500 }
    );
  }
}
