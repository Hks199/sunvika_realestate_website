import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { photo } from "@/lib/site";
import { getServices, getSite } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBanner } from "@/components/CtaBanner";
import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential development, custom villas, commercial construction, turnkey contracting, interiors, renovation and residential & commercial solar installation by Sunvika.",
};

const details: Record<string, string[]> = {
  "Residential Development": ["Apartments & townships", "Vastu-compliant planning", "Clubhouse & amenities"],
  "Villas & Custom Homes": ["Architecture & 3D design", "Approvals handled for you", "Build on your own plot"],
  "Commercial Construction": ["Retail & showrooms", "Office buildings", "Warehouses & industrial sheds"],
  "Turnkey Contracting": ["Fixed-price contracts", "Weekly progress reports", "Third-party quality audits"],
  "Interior Design": ["Modular kitchens & wardrobes", "False ceilings & lighting", "Furniture & décor"],
  "Renovation & Remodelling": ["Structural strengthening", "Floor additions", "Waterproofing & repairs"],
  "Residential Solar": ["PM Surya Ghar subsidy support", "On-grid & hybrid systems", "Net metering handled for you"],
  "Commercial Solar": ["25 kW to 1 MW+ plants", "CAPEX or zero-upfront RESCO", "Remote monitoring & maintenance"],
};

export default async function ServicesPage() {
  const [services, { process }] = await Promise.all([getServices(), getSite()]);
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="What we do"
        title={["One partner for", { accent: "every stage" }, "of building"]}
        text="Planning, design, construction, interiors, solar energy and after-sales care, all under one roof."
        image={photo("photo-1503387762-592deb58ef4e", 2400)}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl space-y-24 px-5 lg:px-8">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`grid items-center gap-12 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}
            >
              <Reveal variant="mask" className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-sand">
                <Image
                  src={s.image.replace("w=900", "w=1400")}
                  alt={s.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition duration-1000 hover:scale-105"
                />
                <span className="absolute left-6 top-6 rounded-full bg-ink/70 px-4 py-1.5 font-display text-white backdrop-blur">
                  0{i + 1}
                </span>
              </Reveal>
              <Reveal delay={250} variant={i % 2 ? "left" : "right"}>
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-accent/15 text-accent-dark">
                  <Icon name={s.icon} className="h-8 w-8" strokeWidth={1.4} />
                </span>
                <h2 className="mt-6 font-display text-4xl md:text-5xl">{s.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-stone">{s.text}</p>
                <ul className="mt-8 space-y-3">
                  {(s.features.length ? s.features : (details[s.title] ?? [])).map((d) => (
                    <li key={d} className="flex items-center gap-3 font-medium">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
                <Link
                  href={s.href ?? "/contact"}
                  className="group mt-10 inline-flex items-center gap-3 font-semibold text-accent-dark"
                >
                  {s.href?.startsWith("/solar") ? "Explore solar solutions" : s.href ? "Learn more" : "Discuss your project"}
                  <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading light eyebrow="Our process" title="From first meeting to final handover" />
          <div className="mt-14 grid gap-6 md:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 100} className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <span className="font-display text-5xl text-accent">{p.step}</span>
                <h3 className="mt-6 font-display text-2xl text-white">{p.title}</h3>
                <p className="mt-2 text-white/60">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
