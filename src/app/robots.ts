import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Customers' quotation links and the internal API stay out of search results. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/estimator/quote/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
