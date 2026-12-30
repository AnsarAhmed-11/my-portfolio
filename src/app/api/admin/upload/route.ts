import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const runtime = "nodejs";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY?.trim();
  if (!privateKey) {
    return NextResponse.json(
      {
        error:
          "ImageKit upload is not configured (missing IMAGEKIT_PRIVATE_KEY). Paste an image URL directly instead.",
      },
      { status: 503 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Invalid multipart form data." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "No image file provided." },
      { status: 400 }
    );
  }

  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: "Only JPG, PNG, WebP, and AVIF images are allowed." },
      { status: 400 }
    );
  }

  if (file.size > MAX_FILE_BYTES) {
    return NextResponse.json(
      { error: "Image must be 5 MB or smaller." },
      { status: 400 }
    );
  }

  const uploadForm = new FormData();
  uploadForm.append("file", file);
  uploadForm.append("fileName", file.name || `project-${Date.now()}.webp`);
  uploadForm.append("folder", "/ahmed-developers/projects");
  uploadForm.append("useUniqueFileName", "true");

  try {
    const authHeader = Buffer.from(`${privateKey}:`, "utf8").toString("base64");
    const res = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
      method: "POST",
      headers: {
        Authorization: `Basic ${authHeader}`,
      },
      body: uploadForm,
    });

    const data = (await res.json().catch(() => null)) as {
      url?: string;
      message?: string;
    } | null;

    if (!res.ok || !data?.url) {
      return NextResponse.json(
        { error: data?.message ?? "Image upload service rejected the file." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, url: data.url }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/admin/upload] Failed:", error);
    return NextResponse.json(
      { error: "Unable to upload image right now." },
      { status: 500 }
    );
  }
}
