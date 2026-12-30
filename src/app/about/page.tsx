import type { Metadata } from "next";
import Image from "next/image";
import { Eye, Target, HeartHandshake } from "lucide-react";
import { getSite } from "@/lib/data";
import { photo } from "@/lib/site";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBanner } from "@/components/CtaBanner";
import { Icon } from "@/components/Icon";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getSite();
  return {
    title: "About Us",
    description: `The story, values and team behind ${site.fullName}.`,
  };
}

// Sample milestones: replace with your company's real history.
const milestones = [
  { year: "2008", text: "Founded with our first residential project of 24 homes." },
  { year: "2012", text: "Expanded into commercial construction and turnkey contracting." },
  { year: "2016", text: "Delivered our 1,000th home and launched our interiors division." },
  { year: "2020", text: "Introduced villa townships and smart-home ready living." },
  { year: "2024", text: "Crossed 2.5 million sq. ft. of construction across the city." },
];

const pillars = [
  { icon: Target, title: "Our Mission", text: "To build quality homes at honest prices and deliver them on the day we promise." },
  { icon: Eye, title: "Our Vision", text: "To be the most trusted name in real estate in Central India, one family at a time." },
  { icon: HeartHandshake, title: "Our Values", text: "Integrity, craftsmanship and transparency guide every decision we make." },
];

export default async function AboutPage() {
  const { site, stats, whyUs } = await getSite();
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="Our story"
        title={["Building trust,", { accent: "brick by brick" }]}
        text={`For more than ${stats[0]?.value ?? 18} years, ${site.fullName} has turned land into landmarks and houses into homes.`}
        image={photo("photo-1600585154340-be6161a56a0c", 2400)}
      />

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="A builder that families recommend to families"
              text="We started with a simple promise: build every home as if our own family would live in it. That promise has shaped thousands of homes, dozens of landmark projects and a reputation earned through referrals."
            />
            <Reveal delay={150}>
              <p className="mt-5 text-lg leading-relaxed text-stone">
                Today our in-house team of architects, structural engineers, site supervisors and interior designers
                handles every project end to end, so quality never depends on a third party.
              </p>
            </Reveal>
          </div>
          <Reveal variant="mask" className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-sand">
            <Image
              src={photo("photo-1504307651254-35680f356dfd", 1400)}
              alt="Sunvika engineers on site"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-5 md:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-5xl text-accent md:text-6xl">
                <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} />
              </p>
              <p className="mt-2 text-sm uppercase tracking-[0.2em] text-white/55">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-3 lg:px-8">
          {pillars.map(({ icon: I, title, text }, i) => (
            <Reveal key={title} delay={i * 100} className="rounded-3xl bg-white p-10 shadow-[0_20px_50px_-30px_rgba(14,17,22,0.3)]">
              <I className="h-12 w-12 text-accent-dark" strokeWidth={1.3} />
              <h3 className="mt-6 font-display text-3xl">{title}</h3>
              <p className="mt-3 leading-relaxed text-stone">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-sand/60 py-24">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <SectionHeading align="center" eyebrow="Our journey" title="Milestones along the way" />
          <ol className="relative mt-16 border-l border-accent/40 pl-10">
            {milestones.map((m, i) => (
              <Reveal as="li" key={m.year} delay={i * 80} className="relative pb-12 last:pb-0">
                <span className="absolute -left-[3.05rem] top-1 grid h-5 w-5 place-items-center rounded-full border-4 border-cream bg-accent" />
                <p className="font-display text-3xl text-accent-dark">{m.year}</p>
                <p className="mt-2 text-lg text-ink/80">{m.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading align="center" eyebrow="Our promise" title="What every Sunvika buyer gets" />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 100} className="rounded-3xl border border-ink/10 p-8">
                <Icon name={w.icon} className="h-10 w-10 text-accent-dark" strokeWidth={1.3} />
                <h3 className="mt-5 font-display text-xl">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
