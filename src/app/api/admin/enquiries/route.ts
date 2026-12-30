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
  const pageParam = Number(searchParams.get("page") ?? 1);
  const pageSizeParam = Number(
    searchParams.get("pageSize") ?? searchParams.get("limit") ?? 20
  );
  const page = Number.isFinite(pageParam) ? pageParam : 1;
  const pageSize = Number.isFinite(pageSizeParam) ? pageSizeParam : 20;

  try {
    const data = await listAdminEnquiries({ status, search, page, pageSize });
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
