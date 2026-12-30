import { getEstimatorPackage } from "@/lib/data";

/**
 * One estimator package (materials, options, scope) for the estimator page.
 * Served from the website's cache, which the API refreshes when the admin panel saves.
 */
export async function GET(_req: Request, ctx: RouteContext<"/api/estimator/[packageId]">) {
  const { packageId } = await ctx.params;
  const pkg = await getEstimatorPackage(packageId);
  if (!pkg) return Response.json({ ok: false, error: "Package not found" }, { status: 404 });
  return Response.json({ ok: true, data: pkg }, { headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=600" } });
}
