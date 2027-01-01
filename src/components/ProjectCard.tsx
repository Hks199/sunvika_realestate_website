import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Play } from "lucide-react";
import type { Project } from "@/lib/projects";
import { Tilt } from "./Motion";
import { CardVideo } from "./ProjectVideo";

const statusStyles: Record<Project["status"], string> = {
  Ongoing: "bg-accent text-white",
  Completed: "bg-emerald-500 text-white",
  Upcoming: "bg-white text-navy",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Tilt max={6} className="rounded-3xl">
      <Link
        href={`/projects/${project.slug}`}
        className="group relative block overflow-hidden rounded-3xl bg-ink-2 shadow-[0_30px_60px_-30px_rgba(1,1,124,0.6)]"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-ink-3">
          <Image
            src={project.image}
            alt={project.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
          />
          {project.video && <CardVideo src={project.video} />}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent opacity-0 transition duration-700 group-hover:opacity-100" />
        </div>

        <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
          <span
            className={`rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider shadow-lg ${statusStyles[project.status]}`}
          >
            {project.status}
          </span>
          <span className="rounded-full border border-white/25 bg-black/20 px-3.5 py-1 text-xs font-medium text-white backdrop-blur">
            {project.category}
          </span>
        </div>

        {project.video && (
          <span className="absolute right-5 top-16 inline-flex items-center gap-1.5 rounded-full bg-black/45 py-1 pl-1.5 pr-3 text-xs font-semibold text-white backdrop-blur">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-accent">
              <Play className="ml-px h-2.5 w-2.5 fill-current" />
            </span>
            Video tour
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 p-6 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2">
          <p className="flex items-center gap-1.5 text-sm text-white/70">
            <MapPin className="h-4 w-4 text-accent" /> {project.location}
          </p>
          <h3 className="mt-2 font-display text-3xl text-white">{project.name}</h3>
          <p className="mt-1 text-sm text-white/60">{project.configuration}</p>
          <div className="relative mt-5 flex items-center justify-between pt-4">
            <span className="absolute inset-x-0 top-0 h-px bg-white/15" />
            <span className="absolute left-0 top-0 h-px w-0 bg-accent transition-all duration-700 group-hover:w-full" />
            <span className="font-semibold text-accent-light">{project.price}</span>
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition duration-500 group-hover:rotate-45 group-hover:bg-accent">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </div>
        </div>
      </Link>
    </Tilt>
  );
}
