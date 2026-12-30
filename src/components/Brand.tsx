"use client";

import Image from "next/image";
import Link from "next/link";
import { useSite } from "./SiteProvider";

// Geometry traced from /src/asset/SUNVIKA_Logo.png (viewBox matches the mark crop)
const TOP = "225,0 448,0 448,47 386,47 222,210 0,210 0,165 60,165";
const BOTTOM = "218,210 442,210 442,256 382,256 218,418 0,418 0,372 56,372";

/** The Sunvika "S" mark as crisp, animatable SVG. */
export function BrandMark({
  light = false,
  className = "",
  topClassName = "",
  bottomClassName = "",
}: {
  light?: boolean;
  className?: string;
  topClassName?: string;
  bottomClassName?: string;
}) {
  return (
    <svg viewBox="0 0 448 418" className={className} aria-hidden>
      <polygon points={TOP} fill="#FC6A00" className={topClassName} />
      <polygon points={BOTTOM} fill={light ? "#FFFFFF" : "#01017C"} className={bottomClassName} />
    </svg>
  );
}

/**
 * Full logo (mark + wordmark + tagline) from the official artwork.
 * `variant="auto"` cross-fades between white and colour versions using the `dark` flag.
 */
export function Logo({
  dark = true,
  className = "h-11",
  priority = false,
}: {
  dark?: boolean;
  className?: string;
  priority?: boolean;
}) {
  const site = useSite();
  return (
    <Link
      href="/"
      aria-label={`${site.fullName}, home`}
      className={`group relative block aspect-[2015/418] ${className}`}
    >
      <Image
        src="/brand/logo-white.png"
        alt={site.fullName}
        fill
        sizes="260px"
        preload={priority}
        className={`object-contain transition-opacity duration-500 ${dark ? "opacity-100" : "opacity-0"}`}
      />
      <Image
        src="/brand/logo.png"
        alt=""
        fill
        sizes="260px"
        className={`object-contain transition-opacity duration-500 ${dark ? "opacity-0" : "opacity-100"}`}
      />
    </Link>
  );
}

/** Large decorative brand shapes that float slowly in the background. */
export function BrandShapes({ light = false }: { light?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <BrandMark
        light={light}
        className="animate-float absolute -right-24 top-10 w-[28rem] opacity-[0.06] [--r:-8deg]"
      />
      <BrandMark
        light={light}
        className="animate-float absolute -left-20 bottom-0 w-72 opacity-[0.05] [--r:12deg] [animation-delay:-3s]"
      />
    </div>
  );
}
