import { NextResponse } from "next/server";
import { getApprovedTestimonials } from "@/lib/public-data";

export const runtime = "nodejs";
export const revalidate = 60;

export async function GET() {
  try {
    const testimonials = await getApprovedTestimonials();

    return NextResponse.json(
      { ok: true, testimonials },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error) {
    console.error("[GET /api/testimonials] Failed:", error);
    return NextResponse.json(
      { error: "Unable to load testimonials right now." },
      { status: 500 }
    );
  }
}
