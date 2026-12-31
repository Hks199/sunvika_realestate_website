"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Calculator, Menu, Phone, X } from "lucide-react";
import { navLinks } from "@/lib/site";
import { useSite } from "./SiteProvider";
import { Logo } from "./Brand";
import { Magnetic } from "./Motion";

/** Estimator is shown as a button next to "Book a Site Visit", not as a text link. */
const ESTIMATOR = "/estimator";
const links = navLinks.filter((l) => l.href !== ESTIMATOR);
const button =
  "btn-shine group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-accent px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_25px_-10px_rgba(252,106,0,0.8)] transition hover:bg-accent-dark xl:px-6";

export function Navbar() {
  const site = useSite();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // Hide while scrolling down, reveal on scroll up
      if (y > 500 && y > lastY.current + 4) setHidden(true);
      else if (y < lastY.current - 4 || y <= 500) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  // Dark style (white logo/links) over hero images and when the mobile menu is open
  const dark = !scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      } ${
        open
          ? "bg-transparent py-5"
          : scrolled
            ? "border-b border-navy/5 bg-white/85 py-3 shadow-[0_10px_40px_-20px_rgba(1,1,124,0.35)] backdrop-blur-xl"
            : "bg-gradient-to-b from-ink/60 to-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo dark={dark} priority className={`transition-all duration-500 ${scrolled ? "h-9" : "h-10 md:h-12"}`} />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`group relative whitespace-nowrap px-2.5 py-2 text-sm font-semibold tracking-wide transition-colors xl:px-4 ${
                  active ? "text-accent" : dark ? "text-white/85 hover:text-white" : "text-navy/75 hover:text-navy"
                }`}
              >
                {l.label}
                <span
                  className={`absolute inset-x-2.5 -bottom-0.5 xl:inset-x-4 h-0.5 origin-left rounded-full bg-accent transition-transform duration-500 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex xl:gap-5">
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phone}`}
            title={site.phone}
            className={`hidden items-center gap-2 whitespace-nowrap text-sm font-semibold transition-colors xl:flex ${
              dark ? "text-white/85 hover:text-white" : "text-navy hover:text-accent"
            }`}
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-accent/15 text-accent">
              <Phone className="h-4 w-4" />
            </span>
            <span className="sr-only">{site.phone}</span>
          </a>
          <Magnetic>
            <Link
              href={ESTIMATOR}
              aria-current={isActive(ESTIMATOR) ? "page" : undefined}
              className={`${button} ${isActive(ESTIMATOR) ? "ring-2 ring-white/70 ring-offset-2 ring-offset-accent" : ""}`}
            >
              <Calculator className="h-4 w-4" />
              Estimator
            </Link>
          </Magnetic>
          <Magnetic>
            <Link href="/contact" className={button}>
              Book a Site Visit
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </Magnetic>
        </div>

        <button
          className={`grid h-11 w-11 place-items-center rounded-full border transition lg:hidden ${
            dark ? "border-white/25 text-white" : "border-navy/15 text-navy"
          }`}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu: expands as a circle from the menu button */}
      <div
        className={`fixed inset-0 -z-10 flex h-[100dvh] flex-col overflow-y-auto bg-ink px-6 pb-10 pt-28 transition-[clip-path] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          open ? "[clip-path:circle(150%_at_100%_0)]" : "pointer-events-none [clip-path:circle(0%_at_100%_0)]"
        }`}
      >
        <nav className="flex flex-col" aria-label="Mobile">
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between border-b border-white/10 py-4 font-display text-3xl font-bold transition-all duration-700 ${
                isActive(l.href) ? "text-accent" : "text-white"
              } ${open ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}
              style={{ transitionDelay: open ? `${150 + i * 70}ms` : "0ms" }}
            >
              {l.label}
              <ArrowRight className="h-6 w-6 opacity-40" />
            </Link>
          ))}
        </nav>
        <div className={`mt-10 space-y-4 transition-all delay-500 duration-700 ${open ? "opacity-100" : "opacity-0"}`}>
          <a href={site.phoneHref} className="flex items-center gap-3 text-white/80">
            <Phone className="h-5 w-5 text-accent" /> {site.phone}
          </a>
          <Link
            href={ESTIMATOR}
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 rounded-full bg-accent py-4 text-center font-semibold text-white"
          >
            <Calculator className="h-5 w-5" /> Estimator
          </Link>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="block rounded-full bg-accent py-4 text-center font-semibold text-white"
          >
            Book a Site Visit
          </Link>
        </div>
      </div>
    </header>
  );
}
