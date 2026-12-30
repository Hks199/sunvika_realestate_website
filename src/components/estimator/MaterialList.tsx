"use client";

import { useMemo, useState } from "react";
import { Check, ChevronDown, RotateCcw, Search, X } from "lucide-react";
import { extraLabel, groupBy, inr, inrShort, type Choices, type EstimatorPackage } from "@/lib/estimator";

/**
 * Step 3: one single-choice list per material, grouped by section.
 * Option 1 is always the included one; every other option shows what it adds
 * per sq ft and for the whole area.
 */
export function MaterialList({
  pkg,
  area,
  choices,
  onChoose,
  onReset,
}: {
  pkg: EstimatorPackage;
  area: number;
  choices: Choices;
  onChoose: (materialId: string, optionNo: number) => void;
  onReset: () => void;
}) {
  const sections = useMemo(() => groupBy(pkg.materials, (m) => m.section), [pkg]);
  const [section, setSection] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Set<string>>(() => new Set(pkg.materials[0] ? [pkg.materials[0].materialId] : []));

  const upgradedIn = (list: EstimatorPackage["materials"]) =>
    list.filter((m) => (choices[m.materialId] ?? 1) !== (m.options[0]?.optionNo ?? 1)).length;
  const totalUpgrades = upgradedIn(pkg.materials);

  const q = query.trim().toLowerCase();
  const visible = sections
    .filter(([name]) => section === "all" || name === section)
    .map(([name, list]) => [
      name,
      q
        ? list.filter((m) =>
            [m.name, ...m.options.map((o) => `${o.name} ${o.specification ?? ""}`)].join(" ").toLowerCase().includes(q),
          )
        : list,
    ] as const)
    .filter(([, list]) => list.length > 0);

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search materials or brands (e.g. Tata, tiles, lift)"
            aria-label="Search materials"
            className="w-full rounded-full border border-navy/10 bg-white py-3 pl-11 pr-10 text-sm shadow-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-stone hover:bg-sand"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        {totalUpgrades > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="animate-rise inline-flex items-center justify-center gap-2 rounded-full border border-navy/15 bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:border-accent hover:text-accent"
          >
            <RotateCcw className="h-4 w-4" /> Reset {totalUpgrades} upgrade{totalUpgrades === 1 ? "" : "s"}
          </button>
        )}
      </div>

      <div className="scrollbar-none -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1" role="tablist" aria-label="Sections">
        {[["all", pkg.materials] as const, ...sections].map(([name, list]) => {
          const active = section === name;
          const ups = upgradedIn(list);
          return (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSection(name)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition duration-300 ${
                active ? "bg-navy text-white shadow-md" : "bg-white text-navy ring-1 ring-navy/10 hover:ring-accent"
              }`}
            >
              {name === "all" ? "All sections" : name}
              <span className={`rounded-full px-1.5 text-xs ${active ? "bg-white/20" : "bg-sand text-stone"}`}>{list.length}</span>
              {ups > 0 && (
                <span key={ups} className="animate-pop grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] text-white">
                  {ups}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Materials */}
      <div className="mt-6 space-y-8">
        {visible.length === 0 && (
          <p className="rounded-3xl bg-white p-8 text-center text-stone ring-1 ring-navy/5">No material matches “{query}”.</p>
        )}
        {visible.map(([name, list]) => (
          <section key={name} aria-label={name}>
            <h3 className="mb-3 flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-stone">
              {name}
              <span className="h-px flex-1 bg-navy/10" />
            </h3>
            <div className="space-y-3">
              {list.map((m, i) => {
                const first = m.options[0]!;
                const chosenNo = choices[m.materialId] ?? first.optionNo;
                const chosen = m.options.find((o) => o.optionNo === chosenNo) ?? first;
                const upgraded = chosen.optionNo !== first.optionNo;
                const isOpen = open.has(m.materialId) || Boolean(q);
                return (
                  <div
                    key={m.materialId}
                    className={`animate-rise overflow-hidden rounded-3xl bg-white ring-1 transition-shadow duration-500 ${
                      upgraded ? "shadow-[0_20px_50px_-30px_rgba(252,106,0,0.6)] ring-accent/40" : "ring-navy/5"
                    }`}
                    style={{ "--i": Math.min(i, 8) } as React.CSSProperties}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(m.materialId)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-4 p-5 text-left"
                    >
                      <span
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl font-display text-xs font-bold transition ${
                          upgraded ? "bg-accent text-white" : "bg-sand text-navy"
                        }`}
                      >
                        {m.materialId.slice(0, 3)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display font-bold text-navy">{m.name}</span>
                        <span className="mt-0.5 block truncate text-sm text-stone">{chosen.name}</span>
                      </span>
                      <span
                        className={`hidden shrink-0 rounded-full px-3 py-1 text-xs font-bold sm:inline ${
                          upgraded ? (chosen.extra ? "bg-accent/10 text-accent-dark" : "bg-emerald-50 text-emerald-700") : "bg-sand text-stone"
                        }`}
                      >
                        {extraLabel(chosen, !upgraded)}
                      </span>
                      <ChevronDown className={`h-5 w-5 shrink-0 text-stone transition duration-500 ${isOpen ? "rotate-180" : ""}`} />
                    </button>

                    <div className="accordion" data-open={isOpen}>
                      <div>
                        <div role="radiogroup" aria-label={m.name} className="grid gap-3 px-5 pb-5 sm:grid-cols-2">
                          {m.options.map((o, idx) => {
                            const selected = o.optionNo === chosen.optionNo;
                            const isFirst = idx === 0;
                            return (
                              <button
                                key={o.optionNo}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                onClick={() => onChoose(m.materialId, o.optionNo)}
                                className={`group relative flex flex-col rounded-2xl border-2 p-4 text-left transition duration-300 active:scale-[0.98] ${
                                  selected
                                    ? "border-accent bg-gradient-to-br from-accent/[0.07] to-transparent"
                                    : "border-navy/10 hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-lg"
                                }`}
                              >
                                <span className="flex items-start gap-3">
                                  <span
                                    className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 transition ${
                                      selected ? "border-accent bg-accent text-white" : "border-navy/20"
                                    }`}
                                  >
                                    {selected && <Check className="animate-pop h-3 w-3" strokeWidth={3.5} />}
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="block font-semibold leading-snug text-navy">{o.name}</span>
                                    {o.specification && <span className="mt-1 block text-xs leading-relaxed text-stone">{o.specification}</span>}
                                  </span>
                                </span>
                                <span className="mt-3 flex flex-wrap items-center justify-between gap-2 pl-8">
                                  <span
                                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                      isFirst ? "bg-emerald-50 text-emerald-700" : o.extra === 0 ? "bg-sky-50 text-sky-700" : "bg-accent/10 text-accent-dark"
                                    }`}
                                  >
                                    {extraLabel(o, isFirst)}
                                  </span>
                                  {o.extra > 0 && area > 0 && (
                                    <span className="text-xs text-stone">
                                      {inrShort(o.extra * area)} for {Math.round(area).toLocaleString("en-IN")} sq ft
                                    </span>
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                        {upgraded && chosen.extra > 0 && (
                          <p className="mx-5 mb-5 rounded-2xl bg-cream px-4 py-3 text-sm text-ink/80">
                            New rate with this option: <b>{inr(pkg.rate + chosen.extra)}/sq ft</b> (package {inr(pkg.rate)} +{" "}
                            {inr(chosen.extra)})
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
