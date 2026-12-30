"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MessageSquareText, Phone } from "lucide-react";
import { useSite } from "./SiteProvider";
import { Whatsapp } from "./Icon";

/** Thumb-friendly action bar on phones: call, WhatsApp or enquire in one tap. */
export function MobileActions() {
  const site = useSite();
  const [hidden, setHidden] = useState(true);
  const lastY = useRef(0);

  useEffect(() => {
    // Stays out of the way on the first screen (heroes have their own CTAs),
    // hides while scrolling down, comes back on scroll up.
    const onScroll = () => {
      const y = window.scrollY;
      if (y < window.innerHeight * 0.6 || y > lastY.current + 6) setHidden(true);
      else if (y < lastY.current - 6) setHidden(false);
      lastY.current = y;
    };
    // Shorter pages: show once the user has scrolled a little
    const onEnd = () => {
      if (window.scrollY >= window.innerHeight * 0.6) setHidden(false);
    };
    window.addEventListener("scrollend", onEnd);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onEnd);
    };
  }, []);

  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[0.7rem] font-semibold transition active:scale-95";

  return (
    <nav
      aria-label="Quick actions"
      className={`fixed inset-x-3 bottom-3 z-40 flex overflow-hidden rounded-2xl border border-white/10 bg-ink/90 pb-[env(safe-area-inset-bottom)] text-white shadow-[0_20px_40px_-15px_rgba(1,1,124,0.7)] backdrop-blur-xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
        hidden ? "translate-y-[150%]" : "translate-y-0"
      }`}
    >
      <a href={site.phoneHref} className={item}>
        <Phone className="h-5 w-5 text-accent" /> Call
      </a>
      <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className={`${item} border-x border-white/10`}>
        <Whatsapp className="h-5 w-5 text-[#25D366]" /> WhatsApp
      </a>
      <Link href="/contact" className={`${item} bg-accent`}>
        <MessageSquareText className="h-5 w-5" /> Enquire
      </Link>
    </nav>
  );
}
