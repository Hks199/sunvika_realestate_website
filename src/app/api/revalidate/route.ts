import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { CACHE_TAGS, type CacheTag } from "@/lib/data";

/**
 * Called by the Sunvika API right after content is changed in the admin panel,
 * so the website shows the change on the next page view.
 *
 *   POST /api/revalidate   X-Revalidate-Secret: <REVALIDATE_SECRET>   { "tags": ["projects"] }
 */
function authorised(req: Request) {
  const expected = process.env.REVALIDATE_SECRET ?? "";
  const given = req.headers.get("x-revalidate-secret") ?? "";
  if (expected.length < 24 || given.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(given), Buffer.from(expected));
}

export async function POST(req: Request) {
  if (!authorised(req)) return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  let tags: unknown;
  try {
    ({ tags } = (await req.json()) as { tags?: unknown });
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  const valid = Array.isArray(tags) ? tags.filter((t): t is CacheTag => CACHE_TAGS.includes(t as CacheTag)) : [];
  if (!valid.length) return Response.json({ ok: false, error: `tags must include one of: ${CACHE_TAGS.join(", ")}` }, { status: 400 });

  // expire: 0 — the next visitor gets fresh content rather than one more stale view.
  for (const tag of valid) revalidateTag(tag, { expire: 0 });
  return Response.json({ ok: true, revalidated: valid });
}
