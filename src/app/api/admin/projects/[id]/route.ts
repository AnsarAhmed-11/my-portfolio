import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  projectUpdateSchema,
  serializeAdminProject,
  slugifyTitle,
} from "@/lib/admin-projects";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { getFirstValidationError } from "@/lib/validation";
import { Project } from "@/models";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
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
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = projectUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: getFirstValidationError(parsed.error),
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const updates = { ...parsed.data };
  if (typeof updates.slug === "string") {
    if (updates.slug === "" && updates.title) {
      updates.slug = slugifyTitle(updates.title);
    } else if (updates.slug === "") {
      delete updates.slug;
    }
  }

  try {
    await connectToDatabase();

    if (updates.slug) {
      const conflict = await Project.findOne({
        slug: updates.slug,
        _id: { $ne: id },
      })
        .select("_id")
        .lean();
      if (conflict) {
        return NextResponse.json(
          { error: `Another project already uses slug "${updates.slug}".` },
          { status: 409 }
        );
      }
    }

    const updated = await Project.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    revalidatePath("/");
    revalidatePath("/api/projects");

    return NextResponse.json({
      ok: true,
      project: serializeAdminProject(updated),
    });
  } catch (error) {
    console.error("[PATCH /api/admin/projects/[id]] Failed:", error);
    return NextResponse.json(
      { error: "Unable to update project." },
      { status: 500 }
    );
  }
}

export async function DELETE(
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
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  try {
    await connectToDatabase();
    const deleted = await Project.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    revalidatePath("/");
    revalidatePath("/api/projects");

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[DELETE /api/admin/projects/[id]] Failed:", error);
    return NextResponse.json(
      { error: "Unable to delete project." },
      { status: 500 }
    );
  }
}
