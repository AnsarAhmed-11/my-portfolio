import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { listAdminEnquiries } from "@/lib/admin-enquiries";
import { getNotificationRecipient, isEmailConfigured } from "@/lib/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") ?? undefined;
  const search = searchParams.get("search") ?? undefined;
  const limitParam = Number(searchParams.get("limit") ?? 100);
  const limit = Number.isFinite(limitParam) ? limitParam : 100;

  try {
    const data = await listAdminEnquiries({ status, search, limit });
    return NextResponse.json({
      ...data,
      emailConfig: {
        configured: isEmailConfigured(),
        recipient: getNotificationRecipient(),
      },
    });
  } catch (error) {
    console.error("[GET /api/admin/enquiries] Failed to fetch:", error);
    return NextResponse.json(
      { error: "Unable to load client applications right now." },
      { status: 500 }
    );
  }
}
