import type { SiteInfo } from "@/lib/data";
import { Facebook, Instagram, Linkedin, Youtube } from "./Icon";

type Network = {
  key: "facebook" | "instagram" | "linkedin" | "youtube";
  label: string;
  Icon: (p: { className?: string }) => React.ReactElement;
  /** Brand fill for the tile. */
  bg: string;
  /** Coloured glow on hover. */
  glow: string;
};

const NETWORKS: Network[] = [
  { key: "facebook", label: "Facebook", Icon: Facebook, bg: "bg-[#1877F2]", glow: "hover:shadow-[0_12px_28px_-8px_rgba(24,119,242,0.75)]" },
  {
    key: "instagram",
    label: "Instagram",
    Icon: Instagram,
    bg: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]",
    glow: "hover:shadow-[0_12px_28px_-8px_rgba(214,36,159,0.75)]",
  },
  { key: "linkedin", label: "LinkedIn", Icon: Linkedin, bg: "bg-[#0A66C2]", glow: "hover:shadow-[0_12px_28px_-8px_rgba(10,102,194,0.75)]" },
  { key: "youtube", label: "YouTube", Icon: Youtube, bg: "bg-[#FF0000]", glow: "hover:shadow-[0_12px_28px_-8px_rgba(255,0,0,0.65)]" },
];

/** The profiles set in the admin panel (Content → Social links). Empty ones are not shown. */
function profiles(socials: SiteInfo["socials"]) {
  return NETWORKS.map((n) => ({ ...n, href: (socials as Record<string, string | undefined>)[n.key] ?? "" })).filter(
    (n) => n.href && n.href !== "#",
  );
}

/** "@sunvikaofficial" for Facebook / Instagram, "LinkedIn profile" style fallback otherwise. */
function handle(href: string, label: string) {
  try {
    const path = new URL(href).pathname.replace(/\/+$/, "").split("/").filter(Boolean);
    const last = path.at(-1);
    if (!last) return label;
    return path[0] === "in" || path[0] === "company" ? `${label} profile` : `@${last}`;
  } catch {
    return label;
  }
}

const tile =
  "relative grid place-items-center overflow-hidden text-white ring-1 ring-white/10 transition duration-300 ease-out hover:-translate-y-1 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";
const sheen =
  "pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full";

/** Round brand-coloured icon buttons (footer). */
export function SocialIcons({ socials, className = "" }: { socials: SiteInfo["socials"]; className?: string }) {
  const list = profiles(socials);
  if (!list.length) return null;
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`} aria-label="Sunvika on social media">
      {list.map(({ key, label, Icon, href, bg, glow }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (opens in a new tab)`}
            title={label}
            className={`group h-11 w-11 rounded-full shadow-lg shadow-black/30 ${tile} ${bg} ${glow}`}
          >
            <span aria-hidden className={sheen} />
            <Icon className="relative h-5 w-5 transition duration-300 group-hover:scale-110" />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Labelled cards with icon, network and handle (contact page). */
export function SocialCards({ socials }: { socials: SiteInfo["socials"] }) {
  const list = profiles(socials);
  if (!list.length) return null;
  return (
    <div className="rounded-3xl bg-white p-6">
      <span className="block text-xs uppercase tracking-widest text-stone">Follow us</span>
      <ul className="mt-4 grid gap-3">
        {list.map(({ key, label, Icon, href, bg, glow }) => (
          <li key={key}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label}: ${handle(href, label)} (opens in a new tab)`}
              className={`group flex items-center gap-3 rounded-2xl border border-navy/10 p-3 transition duration-300 hover:-translate-y-0.5 hover:border-transparent ${glow}`}
            >
              <span className={`h-11 w-11 shrink-0 rounded-xl ${tile} ${bg}`}>
                <span aria-hidden className={sheen} />
                <Icon className="relative h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-ink">{label}</span>
                <span className="block truncate text-xs text-stone">{handle(href, label)}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
