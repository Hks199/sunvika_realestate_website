import { getSite } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

/**
 * sunvika.in/rate-card: a short, permanent link to the latest rate card PDF (estimator page button,
 * WhatsApp, QR codes). It follows whatever PDF is set in the admin panel (Site content → Downloads),
 * so replacing the rate card never breaks a shared link.
 */
export async function GET() {
  const { site } = await getSite();
  const file = site.rateCard.url;
  if (!file) return Response.redirect(`${SITE_URL}/estimator`, 307);

  const url = new URL(file, SITE_URL);
  // Files in the media library (S3, served by the API at /uploads/…) are saved under a friendly name.
  if (url.pathname.startsWith("/uploads/")) url.searchParams.set("download", "Sunvika-Rate-Card");
  return Response.redirect(url.toString(), 307);
}
