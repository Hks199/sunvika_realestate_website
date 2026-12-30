import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getProjects, getSite } from "@/lib/data";
import { navLinks } from "@/lib/site";
import { BrandShapes, Logo } from "./Brand";
import { Facebook, Instagram, Linkedin, Youtube } from "./Icon";

export async function Footer() {
  const [{ site }, projects] = await Promise.all([getSite(), getProjects()]);
  // A profile left empty in the admin panel is not shown.
  const socials = [
    { href: site.socials.facebook, label: "Facebook", Icon: Facebook },
    { href: site.socials.instagram, label: "Instagram", Icon: Instagram },
    { href: site.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: site.socials.youtube, label: "YouTube", Icon: Youtube },
  ].filter((s) => s.href);
  return (
    <footer className="relative overflow-hidden bg-ink text-white/70">
      <div className="h-1 w-full bg-gradient-to-r from-accent via-accent-light to-navy" />
      <BrandShapes light />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-12 pt-20 md:grid-cols-2 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <Logo className="h-12" />
          <p className="mt-6 max-w-sm leading-relaxed">{site.description}</p>
          <div className="mt-8 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:border-accent hover:bg-accent hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="font-display text-lg text-white">Explore</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline transition hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-display text-lg text-white">Our Projects</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {projects.slice(0, 5).map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="link-underline transition hover:text-accent">
                  {p.name} <span className="text-white/40">· {p.status}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-display text-lg text-white">Get in touch</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {site.address}
            </li>
            <li>
              <a href={site.phoneHref} className="flex gap-3 hover:text-accent">
                <Phone className="h-4 w-4 shrink-0 text-accent" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-3 hover:text-accent">
                <Mail className="h-4 w-4 shrink-0 text-accent" /> {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="h-4 w-4 shrink-0 text-accent" /> {site.hours}
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-white/45 md:flex-row lg:px-8">
          <p>© {site.founded}–present {site.fullName}. All rights reserved.</p>
          <p>RERA details are listed on each project page.</p>
        </div>
      </div>
    </footer>
  );
}
