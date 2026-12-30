import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getAdminSiteSettings,
  siteSettingsUpdateSchema,
  updateAdminSiteSettings,
} from "@/lib/admin-settings";
import { isDatabaseConfigured } from "@/lib/mongodb";
import { getFirstValidationError } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await getAdminSiteSettings();
    return NextResponse.json({ ok: true, ...data });
  } catch (error) {
    console.error("[GET /api/admin/settings] Failed:", error);
    return NextResponse.json(
      { error: "Unable to load website settings right now." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = siteSettingsUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: getFirstValidationError(parsed.error),
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const settings = await updateAdminSiteSettings(parsed.data);

    revalidatePath("/");
    revalidatePath("/new-year-offer");
    revalidatePath("/api/settings");

    return NextResponse.json({ ok: true, settings });
  } catch (error) {
    console.error("[PATCH /api/admin/settings] Failed:", error);
    return NextResponse.json(
      { error: "Unable to save website settings." },
      { status: 500 }
    );
  }
}
