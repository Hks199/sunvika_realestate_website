import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { getSite } from "@/lib/data";
import { photo } from "@/lib/site";
import { Reveal } from "./Reveal";
import { Magnetic } from "./Motion";
import { BrandMark } from "./Brand";

export async function CtaBanner() {
  const { site } = await getSite();
  return (
    <section className="px-5 py-24 lg:px-8">
      <Reveal variant="zoom" className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy">
        <Image
          src={photo("photo-1600585154340-be6161a56a0c")}
          alt=""
          fill
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="object-cover opacity-30 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-navy/90 to-navy/40" />
        <BrandMark
          light
          className="animate-float pointer-events-none absolute -right-8 -top-8 w-72 opacity-15 [--r:-10deg]"
        />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />

        <div className="relative grid gap-10 px-8 py-16 md:px-16 md:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <span className="eyebrow eyebrow-light">Your new address awaits</span>
            <h2 className="mt-4 font-display text-4xl leading-tight text-white md:text-5xl">
              Visit a site this weekend. <span className="text-accent-gradient">We&apos;ll pick you up.</span>
            </h2>
            <p className="mt-5 max-w-xl text-white/70">
              Free site visits with pick-up and drop, a walkthrough of the sample flat and an honest discussion on
              pricing and loan options.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row lg:flex-col lg:items-end">
            <Magnetic>
              <Link
                href="/contact"
                className="btn-shine group inline-flex w-full items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 font-semibold text-white shadow-[0_18px_40px_-15px_rgba(252,106,0,0.9)] transition hover:bg-accent-dark"
              >
                Schedule a Visit
                <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/25 px-8 py-4 font-semibold text-white transition hover:border-white hover:bg-white hover:text-navy"
            >
              <Phone className="h-5 w-5" /> {site.phone}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
