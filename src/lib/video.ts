/**
 * A project's walk-through video, as set in the admin panel (Projects → Photos, video & brochure).
 * It can be an uploaded MP4/WebM file or a pasted YouTube link (watch, youtu.be, shorts or embed).
 */
export type ProjectVideo = { kind: "youtube"; id: string } | { kind: "file"; src: string };

const YT_ID = /^[\w-]{11}$/;

export function parseVideo(url?: string): ProjectVideo | null {
  const raw = url?.trim();
  if (!raw) return null;
  try {
    const u = new URL(raw, "https://placeholder.invalid");
    const host = u.hostname.replace(/^(www|m)\./, "");
    let id: string | null = null;
    if (host === "youtu.be") id = u.pathname.slice(1).split("/")[0];
    else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      id = u.searchParams.get("v") ?? u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/)?.[1] ?? null;
    }
    if (id && YT_ID.test(id)) return { kind: "youtube", id };
    if (host === "youtu.be" || host.endsWith("youtube.com")) return null; // a YouTube page that isn't a video
  } catch {
    return null;
  }
  return { kind: "file", src: raw };
}

export const youtubeEmbed = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

export const youtubeThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
