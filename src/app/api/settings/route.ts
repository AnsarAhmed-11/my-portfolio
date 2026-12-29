import { NextResponse } from "next/server";
import { getPublicSiteSettings } from "@/lib/public-data";
import { isOfferActive } from "@/lib/site-config";

export const runtime = "nodejs";
export const revalidate = 60;

export async function GET() {
  try {
    const settings = await getPublicSiteSettings();
    const offerActive = isOfferActive(settings);

    return NextResponse.json(
      {
        ok: true,
        settings: {
          brandName: settings.brandName,
          contactEmail: settings.contactEmail,
          whatsappNumber: settings.whatsappNumber,
          socialLinks: settings.socialLinks,
          offerEnabled: settings.offerEnabled,
          offerStartDate: settings.offerStartDate,
          offerEndDate: settings.offerEndDate,
          offerPrice: settings.offerPrice,
          offerActive,
        },
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error) {
    console.error("[GET /api/settings] Failed:", error);
    return NextResponse.json(
      { error: "Unable to load site settings right now." },
      { status: 500 }
    );
  }
}
