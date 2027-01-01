import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BedDouble,
  Download,
  Building,
  CalendarDays,
  Check,
  FileCheck2,
  MapPin,
  PlayCircle,
  Ruler,
  Sparkles,
} from "lucide-react";
import { getProject, getProjects, getSite } from "@/lib/data";
import { ContactForm } from "@/components/ContactForm";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectVideo } from "@/components/ProjectVideo";
import { Reveal } from "@/components/Reveal";

type Props = { params: Promise<{ slug: string }> };

/** Projects that exist at build time are prerendered; ones added later in the admin panel render on first visit. */
export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.name}: ${project.configuration} in ${project.location}`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const [project, projects, { site }] = await Promise.all([getProject(slug), getProjects(), getSite()]);
  if (!project) notFound();

  const facts = [
    { icon: BedDouble, label: "Configuration", value: project.configuration },
    { icon: Ruler, label: "Carpet area", value: project.area },
    { icon: Building, label: "Total units", value: project.units },
    { icon: CalendarDays, label: "Possession", value: project.possession },
    { icon: FileCheck2, label: "RERA no.", value: project.rera },
  ].filter((f) => f.value);
  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[85vh] items-end overflow-hidden bg-ink pb-16 pt-40">
        <Image
          src={project.image}
          alt={project.name}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="animate-slow-zoom object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
        <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8">
          <Link href="/projects" className="animate-fade-up inline-flex items-center gap-2 text-sm text-white/70 hover:text-accent">
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>
          <div className="animate-fade-up mt-6 flex flex-wrap gap-2 [--d:100ms]">
            <span className="rounded-full bg-accent px-4 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {project.status}
            </span>
            <span className="rounded-full border border-white/30 px-4 py-1 text-xs font-medium text-white">
              {project.category}
            </span>
          </div>
          <h1 className="animate-fade-up mt-5 font-display text-6xl text-white [--d:200ms] md:text-8xl">
            {project.name}
          </h1>
          <p className="animate-fade-up mt-3 font-display text-2xl text-accent-light [--d:300ms]">
            {project.tagline}
          </p>
          <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-x-10 gap-y-4 [--d:400ms]">
            <p className="flex items-center gap-2 text-white/80">
              <MapPin className="h-5 w-5 text-accent" /> {project.location}
            </p>
            <p className="text-white/80">
              Starting at <span className="font-display text-3xl text-accent">{project.price}</span>
            </p>
            {project.video && (
              <a
                href="#video"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 font-semibold text-white backdrop-blur transition hover:bg-accent"
              >
                <PlayCircle className="h-5 w-5" /> Watch video
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Key facts */}
      <section className="relative z-10 mx-auto -mt-px max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-b-3xl bg-ink/10 shadow-xl md:grid-cols-5">
          {facts.map(({ icon: I, label, value }) => (
            <div key={label} className="bg-white p-6">
              <I className="h-6 w-6 text-accent-dark" strokeWidth={1.5} />
              <p className="mt-3 text-xs uppercase tracking-widest text-stone">{label}</p>
              <p className="mt-1 font-semibold">{value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Overview + enquiry */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 lg:grid-cols-[1.5fr_1fr] lg:px-8">
          <div>
            <Reveal>
              <span className="eyebrow">Overview</span>
              <h2 className="mt-4 font-display text-4xl md:text-5xl">About {project.name}</h2>
              <p className="mt-6 text-lg leading-relaxed text-stone">{project.description}</p>
            </Reveal>

            {project.video && (
              <div id="video" className="mt-12 scroll-mt-28">
                <Reveal delay={80}>
                  <h3 className="flex items-center gap-2 font-display text-2xl">
                    <PlayCircle className="h-5 w-5 text-accent-dark" /> Video walk-through
                  </h3>
                  <div className="mt-6">
                    <ProjectVideo src={project.video} poster={project.image} title={project.name} />
                  </div>
                </Reveal>
              </div>
            )}

            <Reveal delay={100} className="mt-12">
              <h3 className="flex items-center gap-2 font-display text-2xl">
                <Sparkles className="h-5 w-5 text-accent-dark" /> Highlights
              </h3>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 rounded-2xl bg-white p-5">
                    <Check className="h-5 w-5 shrink-0 text-accent-dark" /> {h}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={150} className="mt-12">
              <h3 className="font-display text-2xl">Amenities</h3>
              <div className="mt-6 flex flex-wrap gap-3">
                {project.amenities.map((a) => (
                  <span key={a} className="rounded-full border border-ink/10 bg-white px-5 py-2.5 text-sm font-medium">
                    {a}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={200} className="mt-12">
              <h3 className="font-display text-2xl">Gallery</h3>
              <div className="mt-6 grid grid-cols-2 gap-4">
                {project.gallery.map((g, i) => (
                  <div
                    key={g + i}
                    className={`group relative overflow-hidden rounded-2xl bg-sand ${
                      i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-square"
                    }`}
                  >
                    <Image
                      src={g}
                      alt={`${project.name} view ${i + 1}`}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <aside>
            <div className="sticky top-28 rounded-3xl bg-sand/70 p-8">
              <p className="font-display text-3xl">Interested?</p>
              <p className="mt-2 text-stone">
                Get the brochure, floor plans and price sheet, or book a free site visit.
              </p>
              {project.brochure && (
                <a
                  href={project.brochure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center justify-center gap-2 rounded-full border border-navy/20 bg-white px-6 py-3 font-semibold text-navy transition hover:border-accent hover:text-accent-dark"
                >
                  <Download className="h-4 w-4" /> Download brochure
                </a>
              )}
              <div className="mt-6">
                <ContactForm compact defaultInterest={project.name} />
              </div>
              <a href={site.phoneHref} className="mt-6 block text-center font-semibold text-accent-dark">
                Or call {site.phone}
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Related */}
      <section className="bg-ink py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <span className="eyebrow eyebrow-light">You may also like</span>
          <h2 className="mt-4 font-display text-4xl text-white">More Sunvika projects</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
