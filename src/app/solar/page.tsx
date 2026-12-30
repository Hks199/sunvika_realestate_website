import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgePercent, Calculator, Check, ChevronRight, ShieldCheck, Zap } from "lucide-react";
import { getSite } from "@/lib/data";
import { solarBenefits, solarImages } from "@/lib/solar";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Counter } from "@/components/Counter";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { WordReveal } from "@/components/WordReveal";
import { Magnetic, Parallax, Tilt } from "@/components/Motion";
import { BrandShapes } from "@/components/Brand";
import { SolarScene } from "@/components/solar/SolarScene";
import { SegmentShowcase } from "@/components/solar/SegmentShowcase";
import { SavingsCalculator } from "@/components/solar/SavingsCalculator";
import { EnergyFlow } from "@/components/solar/EnergyFlow";
import { SolarTimeline } from "@/components/solar/SolarTimeline";
import { SolarFaq } from "@/components/solar/SolarFaq";

export const metadata: Metadata = {
  title: "Solar Installation: Residential & Commercial",
  description:
    "Rooftop solar for homes and businesses by Sunvika: free site survey, PM Surya Ghar subsidy support, net metering, 25-year warranty and lifetime maintenance.",
};

const heroStats = [
  { value: 90, suffix: "%", label: "Lower bills, up to" },
  { value: 25, suffix: " yrs", label: "Panel warranty" },
  { value: 78, suffix: "K", label: "₹ max. home subsidy" },
  { value: 100, suffix: "%", label: "Paperwork handled" },
];

const quality = [
  "Tier-1 mono PERC & TOPCon panels (BIS / ALMM listed)",
  "On-grid & hybrid inverters from leading brands",
  "Hot-dip galvanised, wind-tested mounting structures",
  "Surge protection, earthing & lightning arrestor as standard",
];

export default async function SolarPage() {
  const { site } = await getSite();
  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden bg-ink pt-32 lg:pt-36">
        <Parallax speed={0.3} className="absolute inset-[-12%_0]">
          <Image
            src={solarImages.hero}
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="animate-slow-zoom object-cover opacity-25"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
        <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-accent/20 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:pb-24">
          <div>
            <nav className="animate-fade-up flex items-center gap-2 text-sm text-white/60" aria-label="Breadcrumb">
              <Link href="/" className="link-underline hover:text-accent">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-accent">Solar</span>
            </nav>
            <span className="eyebrow eyebrow-light animate-fade-up mt-8 [--d:100ms]">
              Sunvika Solar · Residential &amp; Commercial
            </span>
            <h1 className="mt-5 font-display text-5xl font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              <WordReveal parts={["Turn your rooftop into a", { accent: "power plant." }]} baseDelay={150} />
            </h1>
            <p className="animate-fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/70 [--d:650ms]">
              Solar installation for homes and businesses, from a free site survey and subsidy paperwork to net metering
              and years of care. Clean power, lower bills, one trusted partner.
            </p>
            <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-4 [--d:800ms]">
              <Magnetic>
                <Link
                  href="#calculator"
                  className="btn-shine group inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 font-semibold text-white shadow-[0_18px_40px_-15px_rgba(252,106,0,0.9)] transition hover:bg-accent-dark"
                >
                  <Calculator className="h-5 w-5" /> Calculate my savings
                </Link>
              </Magnetic>
              <Link
                href="#quote"
                className="group inline-flex items-center gap-3 rounded-full border border-white/25 px-8 py-4 font-semibold text-white transition hover:border-white hover:bg-white hover:text-navy"
              >
                Free site survey <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Illustration with floating highlights */}
          <div className="animate-fade-up relative mx-auto w-full max-w-xl [--d:300ms]">
            <SolarScene className="w-full drop-shadow-[0_40px_60px_rgba(0,0,0,0.45)]" />
            <div className="animate-float absolute left-0 top-[8%] flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white shadow-xl backdrop-blur-md [--r:-2deg] sm:left-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent">
                <Zap className="h-5 w-5" />
              </span>
              <span className="text-sm leading-tight">
                <b className="block font-display">Up to 90%</b>
                <span className="text-white/60">lower bills</span>
              </span>
            </div>
            <div className="animate-float absolute -bottom-2 right-0 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-navy shadow-2xl [--r:2deg] [animation-delay:-3s] sm:right-4">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-navy text-white">
                <BadgePercent className="h-5 w-5" />
              </span>
              <span className="text-sm leading-tight">
                <b className="block font-display">₹78,000 subsidy*</b>
                <span className="text-stone">for eligible homes</span>
              </span>
            </div>
            <div className="animate-float absolute bottom-[30%] left-[-2%] hidden items-center gap-2 rounded-full border border-white/15 bg-ink/70 px-4 py-2 text-sm text-white backdrop-blur-md [animation-delay:-5s] sm:flex">
              <ShieldCheck className="h-4 w-4 text-accent" /> 25-yr warranty
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="relative border-t border-white/10 bg-ink/70 backdrop-blur-md">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 md:grid-cols-4 lg:px-8">
            {heroStats.map((s, i) => (
              <div
                key={s.label}
                className="animate-fade-up border-white/10 py-5 text-center md:border-l md:first:border-l-0"
                style={{ "--d": `${1000 + i * 100}ms` } as React.CSSProperties}
              >
                <p className="font-display text-3xl font-bold text-accent md:text-4xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/55">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Residential / Commercial ───────── */}
      <section className="relative scroll-mt-20 overflow-hidden py-28" id="residential">
        <span id="commercial" className="absolute top-0 scroll-mt-20" aria-hidden />
        <BrandShapes />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Solar solutions"
            title={
              <>
                Built for your home. <em className="text-accent">Scaled for your business.</em>
              </>
            }
            text="Choose your property type to see what we install, how big it gets and what it generates."
          />
          <div className="mt-12">
            <SegmentShowcase />
          </div>
        </div>
      </section>

      {/* ───────── Savings calculator ───────── */}
      <section id="calculator" className="relative scroll-mt-20 overflow-hidden bg-ink py-28">
        <BrandShapes light />
        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-navy/60 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            light
            align="center"
            eyebrow="Solar savings calculator"
            title={
              <>
                See how much the sun can <em className="text-accent">save you</em>
              </>
            }
            text="Slide to your average monthly bill. Every number updates instantly."
          />
          <Reveal variant="zoom" className="mt-14">
            <SavingsCalculator />
          </Reveal>
        </div>
      </section>

      {/* ───────── How it works ───────── */}
      <section className="relative overflow-hidden bg-navy py-28">
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-navy to-ink" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            light
            eyebrow="How solar works"
            title="From sunlight to savings in five steps"
            text="Your panels generate power all day. You use what you need, and the surplus flows to the grid for bill credits."
          />
          <div className="mt-16">
            <EnergyFlow />
          </div>
        </div>
      </section>

      {/* ───────── Benefits ───────── */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Why go solar with Sunvika"
            title="Benefits that pay you back every month"
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solarBenefits.map((b, i) => (
              <Reveal key={b.title} delay={(i % 3) * 120}>
                <Tilt max={6} className="h-full rounded-3xl">
                  <div className="group relative h-full overflow-hidden rounded-3xl border border-navy/10 bg-white p-9 transition duration-500 hover:border-transparent hover:shadow-[0_30px_60px_-30px_rgba(1,1,124,0.5)]">
                    <span className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-accent/10 transition-transform duration-700 group-hover:scale-[5]" />
                    <div className="relative">
                      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-navy text-white transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-accent">
                        <Icon name={b.icon} className="h-8 w-8" strokeWidth={1.5} />
                      </span>
                      <h3 className="mt-7 font-display text-2xl text-navy">{b.title}</h3>
                      <p className="mt-3 leading-relaxed text-stone">{b.text}</p>
                    </div>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Quality components ───────── */}
      <section className="relative overflow-hidden bg-sand/70 py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
          <div className="relative">
            <Reveal variant="mask" className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-sand">
              <Image
                src={solarImages.install}
                alt="Sunvika engineers wiring a solar installation"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal
              variant="right"
              delay={500}
              className="absolute -bottom-8 right-6 rounded-2xl bg-navy px-6 py-5 text-white shadow-[0_25px_50px_-20px_rgba(1,1,124,0.7)]"
            >
              <p className="font-display text-3xl font-bold leading-none text-accent">
                <Counter value={100} suffix="%" />
              </p>
              <p className="mt-1 text-xs text-white/65">In-house certified engineers</p>
            </Reveal>
          </div>
          <div>
            <SectionHeading
              eyebrow="Engineered to last"
              title={
                <>
                  Premium components. <em className="text-accent">Zero shortcuts.</em>
                </>
              }
              text="A solar plant runs for 25 years, so every part matters. We specify proven, certified hardware and install it to strict safety standards."
            />
            <ul className="mt-8 space-y-4">
              {quality.map((q, i) => (
                <Reveal as="li" key={q} variant="left" delay={150 + i * 90} className="flex items-start gap-3 font-semibold text-navy">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {q}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── Process timeline ───────── */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Our installation process"
            title="Survey to switch-on, we handle everything"
            text="One team, one point of contact and clear timelines at every step."
          />
          <div className="mt-20">
            <SolarTimeline />
          </div>
        </div>
      </section>

      {/* ───────── FAQ + Quote ───────── */}
      <section id="quote" className="relative scroll-mt-20 overflow-hidden bg-sand/70 py-28">
        <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <SectionHeading eyebrow="Questions, answered" title="Solar FAQs" />
            <Reveal className="mt-10">
              <SolarFaq />
            </Reveal>
            <p className="mt-6 text-xs leading-relaxed text-stone">
              *Subsidy under PM Surya Ghar: Muft Bijli Yojana for eligible residential grid-connected systems, as per
              current government guidelines, which may change. Savings depend on your tariff, usage, roof and location.
            </p>
          </div>
          <Reveal variant="right" delay={150}>
            <div className="sticky top-28 overflow-hidden rounded-[2rem] bg-ink p-8 shadow-[0_40px_80px_-40px_rgba(1,1,124,0.7)] md:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-accent/30 blur-3xl" />
              <span className="eyebrow eyebrow-light relative">Free site survey</span>
              <h2 className="relative mt-4 font-display text-3xl text-white md:text-4xl">Book your solar consultation</h2>
              <p className="relative mt-3 text-white/60">
                Share your details and our solar expert will call you, usually within one working day. Prefer to talk
                now?{" "}
                <a href={site.phoneHref} className="font-semibold text-accent-light link-underline">
                  {site.phone}
                </a>
              </p>
              <div className="relative mt-8 [&_form_button]:bg-accent [&_form_button:hover]:bg-accent-dark [&_form_p]:text-white/50 [&_input]:bg-white/95 [&_select]:bg-white/95 [&_textarea]:bg-white/95">
                <ContactForm defaultInterest="Solar: Residential rooftop" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
