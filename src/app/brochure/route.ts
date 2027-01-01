import { getSite } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

/**
 * sunvika.in/brochure: a short, permanent link to the latest company brochure (for QR codes,
 * WhatsApp and the floating button). It follows whatever PDF is set in the admin panel
 * (Site content → Brochure), so replacing the brochure never breaks a shared link.
 */
export async function GET() {
  const { site } = await getSite();
  const file = site.brochure.url;
  if (!file) return Response.redirect(`${SITE_URL}/contact`, 307);

  const url = new URL(file, SITE_URL);
  // Files in the media library (S3, served by the API at /uploads/…) can be saved under a friendly name.
  if (url.pathname.startsWith("/uploads/")) url.searchParams.set("download", "Sunvika-Brochure");
  return Response.redirect(url.toString(), 307);
}
