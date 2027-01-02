import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Clock, Factory, House, MapPin, Phone, Sun } from "lucide-react";
import { photo } from "@/lib/site";
import { featuredProjects, getProjects, getServices, getSite, getTestimonials } from "@/lib/data";
import { Counter } from "@/components/Counter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Testimonials } from "@/components/Testimonials";
import { ContactForm } from "@/components/ContactForm";
import { Icon, Whatsapp } from "@/components/Icon";
import { HeroSlider } from "@/components/HeroSlider";
import { VillaTour } from "@/components/VillaTour";
import { Magnetic, Parallax, Tilt } from "@/components/Motion";
import { BrandMark, BrandShapes } from "@/components/Brand";
import { SolarScene } from "@/components/solar/SolarScene";

export default async function HomePage() {
  const [{ site, stats, heroSlides, whyUs, process, partners }, projects, services, testimonials] = await Promise.all([
    getSite(),
    getProjects(),
    getServices(),
    getTestimonials(),
  ]);
  return (
    <>
      <VillaTour />

      {/* ───────── Stats band ───────── */}
      <section className="relative overflow-hidden bg-navy">
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-ink-3 to-navy" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-2 px-5 md:grid-cols-4 lg:px-8">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 110}
              className="group border-white/10 py-10 text-center even:border-l md:border-l md:first:border-l-0"
            >
              <p className="font-display text-4xl font-extrabold text-white transition-colors duration-500 group-hover:text-accent md:text-5xl">
                <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} />
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/55">{s.label}</p>
              <span className="mx-auto mt-4 block h-0.5 w-8 bg-accent transition-all duration-700 group-hover:w-20" />
            </Reveal>
          ))}
        </div>
      </section>
      <HeroSlider as="h2" slides={heroSlides} />

      {/* ───────── About ───────── */}
      <section className="relative overflow-hidden py-28">
        <BrandShapes />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
          <div className="relative">
            <Reveal variant="mask" className="relative aspect-[4/5] w-[82%] overflow-hidden rounded-[2rem] bg-sand">
              {/* Building under construction in Ahmedabad, Gujarat: photo by Saumya Jain on Unsplash (unsplash.com/photos/2wqCQc9WpIw), Unsplash License. A stock photo, not a Sunvika site. */}
              <Image
                src="/images/about-construction-ahmedabad.jpg"
                alt="Concrete building under construction with scaffolding and safety nets in Ahmedabad, India"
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
                <p className="font-display text-2xl font-bold leading-none">{stats[0]?.value ?? 18}+</p>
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
                    href={s.href ?? "/services"}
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

      {/* ───────── Services marquee ───────── */}
      <section aria-hidden className="overflow-hidden py-14 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div className="-rotate-2">
          <div className="animate-marquee flex w-max items-center gap-10 [animation-duration:55s]">
            {[0, 1].map((k) =>
              ["Construction", "Residential", "Villas", "Interiors", "Commercial", "Solar", "Architecture"].map((w) => (
                <span key={`${k}-${w}`} className="flex items-center gap-10 font-display text-6xl font-extrabold md:text-8xl">
                  <span className="text-outline cursor-default">{w}</span>
                  <span className="h-4 w-4 rotate-45 bg-accent" />
                </span>
              )),
            )}
          </div>
          <div className="animate-marquee-reverse mt-8 flex w-max items-center gap-10 [animation-duration:60s]">
            {[0, 1].map((k) =>
              ["On-time delivery", "Fixed pricing", "RERA registered", "Premium materials", "Lifetime support"].map((w) => (
                <span key={`${k}-${w}`} className="flex items-center gap-10 font-display text-3xl font-bold text-navy/80 md:text-5xl">
                  {w}
                  <BrandMark className="h-8 w-8 md:h-10 md:w-10" />
                </span>
              )),
            )}
          </div>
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
            <ProjectGrid projects={featuredProjects(projects)} light limit={6} />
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

      {/* ───────── Testimonials (only when real reviews are published) ───────── */}
      {testimonials.length > 0 && (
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
              <Testimonials items={testimonials} />
            </div>
          </div>
        </Reveal>
      </section>
      )}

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

      {/* ───────── Enquiry ───────── */}
      <section className="relative overflow-hidden bg-ink py-28">
        <BrandShapes light />
        <div className="pointer-events-none absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-accent/15 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <div>
            <SectionHeading
              light
              eyebrow="Let's talk"
              title={
                <>
                  Ready to build? <em className="text-accent">Let&apos;s plan it together.</em>
                </>
              }
              text="Tell us what you have in mind. A Sunvika advisor will call you back within one working day with ideas, timelines and an honest estimate."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { href: site.phoneHref, Icon: Phone, label: "Call us", value: site.phone, ext: false },
                { href: site.whatsappHref, Icon: Whatsapp, label: "WhatsApp", value: "Chat now", ext: true },
                { href: "/contact", Icon: MapPin, label: "Visit us", value: "Raipur office", ext: false },
              ].map(({ href, Icon: I, label, value, ext }, i) => (
                <Reveal key={label} delay={150 + i * 100}>
                  <a
                    href={href}
                    {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-500 hover:-translate-y-1 hover:border-accent hover:bg-white/10"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-white transition duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                      <I className="h-5 w-5" />
                    </span>
                    <span className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">{label}</span>
                    <span className="mt-1 font-semibold text-white">{value}</span>
                  </a>
                </Reveal>
              ))}
            </div>
            <Reveal delay={450} className="mt-8 flex items-center gap-3 text-sm text-white/55">
              <Clock className="h-4 w-4 text-accent" /> {site.hours}
            </Reveal>
          </div>
          <Reveal variant="right" delay={150}>
            <div className="relative rounded-[2rem] bg-white p-7 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] md:p-10">
              <div className="absolute -top-px left-12 right-12 h-1 rounded-b-full bg-gradient-to-r from-accent via-accent-light to-navy" />
              <p className="font-display text-2xl font-bold text-navy md:text-3xl">Get a free consultation</p>
              <p className="mb-7 mt-2 text-stone">No obligation. Just honest advice for your home or business.</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
