import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Factory, House, Play, Sun } from "lucide-react";
import { photo, stats } from "@/lib/site";
import { projects } from "@/lib/projects";
import { partners, process, services, whyUs } from "@/lib/content";
import { Counter } from "@/components/Counter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Testimonials } from "@/components/Testimonials";
import { ContactForm } from "@/components/ContactForm";
import { CtaBanner } from "@/components/CtaBanner";
import { Icon } from "@/components/Icon";
import { WordReveal } from "@/components/WordReveal";
import { Magnetic, Parallax, Tilt } from "@/components/Motion";
import { BrandMark, BrandShapes } from "@/components/Brand";
import { SolarScene } from "@/components/solar/SolarScene";

export default function HomePage() {
  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink">
        <Parallax speed={0.35} className="absolute inset-[-15%_0]">
          <Image
            src={photo("photo-1600596542815-ffad4c1539a9", 2400)}
            alt="Modern luxury home at dusk"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="animate-slow-zoom object-cover"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-navy/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
        <BrandMark
          light
          className="animate-float pointer-events-none absolute -right-16 top-24 hidden w-[26rem] opacity-[0.07] lg:block [--r:-8deg]"
        />

        <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-5 pb-36 pt-36 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:px-8">
          <div>
            <span className="eyebrow eyebrow-light animate-fade-up">Powering tomorrow · Building today</span>
            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-[5rem]">
              <WordReveal parts={["The art of building", { accent: "your forever" }, "home."]} baseDelay={100} />
            </h1>
            <p className="animate-fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/70 [--d:650ms]">
              Premium apartments, villas and commercial spaces, designed with care and delivered on time,
              backed by {stats[0].value}+ years of building trust.
            </p>
            <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-6 [--d:800ms]">
              <Magnetic>
                <Link
                  href="/projects"
                  className="btn-shine group inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 font-semibold text-white shadow-[0_18px_40px_-15px_rgba(252,106,0,0.9)] transition hover:bg-accent-dark"
                >
                  Explore Projects
                  <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <Link href="/about" className="group inline-flex items-center gap-4 font-semibold text-white">
                <span className="relative grid h-14 w-14 place-items-center rounded-full border border-white/30 backdrop-blur transition duration-500 group-hover:border-accent group-hover:bg-accent">
                  <span className="absolute inset-0 animate-ping rounded-full border border-white/30 [animation-duration:2.5s]" />
                  <Play className="h-5 w-5 fill-current" />
                </span>
                <span className="link-underline">Our Story</span>
              </Link>
            </div>
          </div>

          {/* Floating enquiry card */}
          <div className="animate-fade-up hidden [--d:950ms] lg:block">
            <div className="relative ml-auto max-w-md rounded-3xl border border-white/15 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
              <div className="absolute -top-px left-10 right-10 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
              <p className="font-display text-2xl font-bold text-white">Find your dream home</p>
              <p className="mt-1 text-sm text-white/60">Get a call back from our property advisor.</p>
              <div className="mt-6 [&_input]:bg-white/95 [&_p]:text-white/50 [&_select]:bg-white/95">
                <ContactForm compact />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="animate-fade-up absolute bottom-32 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-white/50 [--d:1200ms] md:flex">
          <span className="flex h-10 w-6 justify-center rounded-full border border-white/30 pt-2">
            <span className="animate-scroll-dot h-2 w-1 rounded-full bg-accent" />
          </span>
          Scroll
        </div>

        {/* Stats strip */}
        <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-ink/70 backdrop-blur-md">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 md:grid-cols-4 lg:px-8">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="animate-fade-up border-white/10 py-5 text-center md:border-l md:first:border-l-0"
                style={{ "--d": `${1000 + i * 100}ms` } as React.CSSProperties}
              >
                <p className="font-display text-3xl font-bold text-accent md:text-4xl">
                  <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} />
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/55">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── About ───────── */}
      <section className="relative overflow-hidden py-28">
        <BrandShapes />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
          <div className="relative">
            <Reveal variant="mask" className="relative aspect-[4/5] w-[82%] overflow-hidden rounded-[2rem] bg-sand">
              <Image
                src={photo("photo-1541888946425-d81bb19240f5", 1200)}
                alt="Sunvika construction site"
                fill
                sizes="(min-width: 1024px) 40vw, 80vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal
              variant="zoom"
              delay={350}
              className="absolute bottom-[-2rem] right-0 aspect-square w-[52%] overflow-hidden rounded-[2rem] border-8 border-cream bg-sand shadow-2xl"
            >
              <Image
                src={photo("photo-1600607687939-ce8a6c25118c", 900)}
                alt="Finished interior by Sunvika"
                fill
                sizes="(min-width: 1024px) 26vw, 50vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal
              variant="right"
              delay={600}
              className="absolute left-[58%] top-10 flex items-center gap-3 rounded-2xl bg-navy px-5 py-4 text-white shadow-[0_25px_50px_-20px_rgba(1,1,124,0.7)]"
            >
              <Award className="h-10 w-10 text-accent" strokeWidth={1.3} />
              <div>
                <p className="font-display text-2xl font-bold leading-none">{stats[0].value}+</p>
                <p className="text-xs text-white/60">Years of trust</p>
              </div>
            </Reveal>
          </div>

          <div>
            <SectionHeading
              eyebrow="About Sunvika"
              title={
                <>
                  We don&apos;t just build structures. <em className="text-accent">We build legacies.</em>
                </>
              }
              text="Since our first project, Sunvika has grown into one of the region's most trusted names in real estate and construction. Every home we build follows one belief: a family's biggest investment deserves the highest standard of care."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "In-house architects & engineers",
                "Transparent, fixed pricing",
                "Bank-approved projects",
                "Quality checks at every stage",
              ].map((item, i) => (
                <Reveal key={item} variant="left" delay={150 + i * 90}>
                  <p className="flex items-center gap-3 font-semibold text-navy">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" /> {item}
                  </p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={500}>
              <Magnetic className="mt-10">
                <Link
                  href="/about"
                  className="btn-shine group inline-flex items-center gap-3 rounded-full bg-navy px-8 py-4 font-semibold text-white transition hover:bg-ink"
                >
                  Discover our story <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                </Link>
              </Magnetic>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── Services ───────── */}
      <section className="bg-sand/70 py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="What we do" title="Complete solutions, from land to living room" />
            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-2 font-semibold text-accent-dark"
            >
              <span className="link-underline">All services</span>
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 4) * 110} variant="up">
                <Tilt max={5} className="h-full rounded-3xl">
                  <Link
                    href={"href" in s ? s.href : "/services"}
                    className="group relative block h-full overflow-hidden rounded-3xl bg-white p-8 transition duration-500 hover:shadow-[0_30px_60px_-25px_rgba(1,1,124,0.4)]"
                  >
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, 50vw"
                      className="scale-110 object-cover opacity-0 transition duration-1000 group-hover:scale-100 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-navy/95 to-ink/90 opacity-0 transition duration-700 group-hover:opacity-100" />
                    <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-700 group-hover:scale-x-100" />
                    <div className="relative">
                      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-accent/10 text-accent transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-accent group-hover:text-white">
                        <Icon name={s.icon} className="h-8 w-8" strokeWidth={1.4} />
                      </span>
                      <h3 className="mt-7 font-display text-2xl text-navy transition group-hover:text-white">{s.title}</h3>
                      <p className="mt-3 leading-relaxed text-stone transition group-hover:text-white/75">{s.text}</p>
                      <span className="mt-6 flex items-end justify-between">
                        <span className="font-display text-5xl font-extrabold text-navy/5 transition group-hover:text-white/10">
                          0{i + 1}
                        </span>
                        <ArrowRight className="mb-2 h-5 w-5 -translate-x-3 text-accent opacity-0 transition duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                      </span>
                    </div>
                  </Link>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Solar ───────── */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal
            variant="zoom"
            className="relative grid items-center gap-10 overflow-hidden rounded-[2.5rem] bg-ink p-8 md:p-14 lg:grid-cols-[1fr_1.05fr]"
          >
            <div className="pointer-events-none absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-accent/25 blur-[110px]" />
            <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-navy blur-[100px]" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-accent-light">
                <Sun className="h-4 w-4 animate-[spin_12s_linear_infinite]" /> Sunvika Solar
              </span>
              <h2 className="mt-6 font-display text-4xl leading-[1.1] text-white md:text-5xl">
                Let your building <em className="text-accent-gradient">power itself</em>
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/65">
                Rooftop solar for homes and businesses, with subsidy support, net metering and a 25-year warranty. Lower
                bills from the first month.
              </p>
              <div className="mt-9 grid gap-4 sm:grid-cols-2">
                {[
                  { href: "/solar#residential", Icon: House, title: "Residential", text: "Homes, villas & societies" },
                  { href: "/solar#commercial", Icon: Factory, title: "Commercial", text: "Shops, offices & factories" },
                ].map(({ href, Icon: I, title, text }) => (
                  <Link
                    key={href}
                    href={href}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-500 hover:-translate-y-1 hover:border-accent"
                  >
                    <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                    <span className="relative flex items-center justify-between">
                      <I className="h-8 w-8 text-accent transition-colors duration-500 group-hover:text-white" strokeWidth={1.5} />
                      <ArrowRight className="h-5 w-5 text-white/40 transition duration-500 group-hover:translate-x-1 group-hover:text-white" />
                    </span>
                    <span className="relative mt-4 block font-display text-xl font-bold text-white">{title}</span>
                    <span className="relative text-sm text-white/55 transition-colors duration-500 group-hover:text-white/85">
                      {text}
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                href="/solar#calculator"
                className="group mt-8 inline-flex items-center gap-2 font-semibold text-accent-light"
              >
                <span className="link-underline">Calculate your savings</span>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="relative">
              <SolarScene className="w-full drop-shadow-[0_40px_60px_rgba(0,0,0,0.45)]" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── Projects ───────── */}
      <section className="relative overflow-hidden bg-ink py-28">
        <BrandShapes light />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            light
            eyebrow="Featured projects"
            title={
              <>
                Addresses that <em className="text-accent">define</em> the skyline
              </>
            }
            text="Explore our ongoing, completed and upcoming developments across the city."
          />
          <div className="mt-12">
            <ProjectGrid projects={projects} light limit={6} />
          </div>
          <Reveal className="mt-14 text-center">
            <Magnetic>
              <Link
                href="/projects"
                className="btn-shine group inline-flex items-center gap-3 rounded-full border border-white/25 px-8 py-4 font-semibold text-white transition hover:border-accent hover:bg-accent"
              >
                View all projects <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </section>

      {/* ───────── Why choose us ───────── */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Why Sunvika"
            title="Built on trust, delivered with pride"
            text="Thousands of families chose us for one simple reason: we do what we promise."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 120} variant="up">
                <div className="group relative h-full overflow-hidden rounded-3xl border border-navy/10 bg-white p-9 transition duration-500 hover:-translate-y-2 hover:border-transparent hover:shadow-[0_30px_60px_-30px_rgba(1,1,124,0.45)]">
                  <span className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10 transition-transform duration-700 group-hover:scale-[4]" />
                  <div className="relative">
                    <Icon
                      name={w.icon}
                      className="h-11 w-11 text-accent transition duration-500 group-hover:scale-110"
                      strokeWidth={1.3}
                    />
                    <h3 className="mt-6 font-display text-xl text-navy">{w.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-stone">{w.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Process ───────── */}
      <section className="relative overflow-hidden bg-navy py-28">
        <Parallax speed={0.2} className="absolute inset-[-20%_0]">
          <Image
            src={photo("photo-1503387762-592deb58ef4e", 2000)}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-15 mix-blend-luminosity"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/80 to-ink" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading light eyebrow="How we work" title="A simple, transparent process" />
          <div className="relative mt-16 grid gap-10 md:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 180} variant="up" className="group relative">
                <span className="font-display text-7xl font-extrabold text-white/10 transition duration-500 group-hover:text-accent/60">
                  {p.step}
                </span>
                <div className="relative mt-2 h-px w-full bg-white/15">
                  <span className="absolute left-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_6px_rgba(252,106,0,0.2)]" />
                </div>
                <h3 className="mt-6 font-display text-2xl text-white">{p.title}</h3>
                <p className="mt-2 text-white/60">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Testimonials ───────── */}
      <section className="py-28">
        <Reveal
          variant="zoom"
          className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-ink lg:mx-8 lg:grid-cols-2 xl:mx-auto"
        >
          <div className="relative min-h-80 overflow-hidden bg-ink-3">
            <Image
              src={photo("photo-1560518883-ce09059eeffa", 1400)}
              alt="Family receiving keys to their new home"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition duration-[2s] hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink" />
          </div>
          <div className="relative p-10 md:p-16">
            <BrandMark light className="pointer-events-none absolute bottom-8 right-8 w-24 opacity-10" />
            <span className="eyebrow eyebrow-light">Client stories</span>
            <div className="mt-8">
              <Testimonials />
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────── Partners marquee ───────── */}
      <section className="border-y border-navy/10 bg-white py-10">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-stone">
          Materials &amp; finance partners
        </p>
        <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          <div className="animate-marquee flex w-max gap-16">
            {[...partners, ...partners].map((p, i) => (
              <span
                key={i}
                className="whitespace-nowrap font-display text-2xl font-bold text-navy/25 transition hover:text-accent"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
