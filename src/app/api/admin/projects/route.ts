import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  listAdminProjects,
  projectInputSchema,
  serializeAdminProject,
  slugifyTitle,
} from "@/lib/admin-projects";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { getFirstValidationError } from "@/lib/validation";
import { Project } from "@/models";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await listAdminProjects();
    return NextResponse.json({ ok: true, ...data });
  } catch (error) {
    console.error("[GET /api/admin/projects] Failed:", error);
    return NextResponse.json(
      { error: "Unable to load projects right now." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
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

  const parsed = projectInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: getFirstValidationError(parsed.error),
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const slug = data.slug || slugifyTitle(data.title) || `project-${Date.now()}`;

  try {
    await connectToDatabase();

    const existing = await Project.findOne({ slug }).select("_id").lean();
    if (existing) {
      return NextResponse.json(
        { error: `A project with slug "${slug}" already exists.` },
        { status: 409 }
      );
    }

    const created = await Project.create({
      ...data,
      slug,
    });

    revalidatePath("/");
    revalidatePath("/api/projects");

    return NextResponse.json(
      { ok: true, project: serializeAdminProject(created.toObject()) },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/admin/projects] Failed:", error);
    return NextResponse.json(
      { error: "Unable to create project." },
      { status: 500 }
    );
  }
}
