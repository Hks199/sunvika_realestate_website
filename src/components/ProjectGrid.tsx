"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";

const filters = ["All", "Ongoing", "Completed", "Upcoming"] as const;
type Filter = (typeof filters)[number];

export function ProjectGrid({
  projects,
  light = false,
  limit,
}: {
  projects: Project[];
  light?: boolean;
  limit?: number;
}) {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(() => {
    const list = filter === "All" ? projects : projects.filter((p) => p.status === filter);
    return limit ? list.slice(0, limit) : list;
  }, [filter, projects, limit]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {filters.map((f) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.status === f).length;
          const active = f === filter;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                active
                  ? "border-accent bg-accent text-white"
                  : light
                    ? "border-white/20 text-white/75 hover:border-accent hover:text-accent"
                    : "border-ink/15 text-ink/70 hover:border-accent-dark hover:text-accent-dark"
              }`}
            >
              {f} <span className="ml-1 opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <div key={filter} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p, i) => (
          <div key={p.slug} className="animate-fade-up" style={{ animationDelay: `${i * 90}ms` }}>
            <ProjectCard project={p} />
          </div>
        ))}
      </div>

      {visible.length === 0 && (
        <p
          key={`empty-${filter}`}
          className={`animate-fade-up mt-2 rounded-3xl border border-dashed px-6 py-14 text-center ${
            light ? "border-white/20 text-white/60" : "border-ink/15 text-stone"
          }`}
        >
          {filter === "All" ? "New projects are coming soon." : `No ${filter.toLowerCase()} projects right now. Check back soon.`}
        </p>
      )}
    </div>
  );
}
