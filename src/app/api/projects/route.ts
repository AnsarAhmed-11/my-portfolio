import { NextResponse } from "next/server";
import { getPublishedProjects } from "@/lib/public-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const featuredOnly = searchParams.get("featured") === "true";
    const projects = await getPublishedProjects({ featuredOnly });

    return NextResponse.json(
      { ok: true, projects },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error) {
    console.error("[GET /api/projects] Failed:", error);
    return NextResponse.json(
      { error: "Unable to load projects right now." },
      { status: 500 }
    );
  }
}
