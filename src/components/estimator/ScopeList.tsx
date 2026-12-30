"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, CheckCircle2, ChevronDown, Columns3, Info } from "lucide-react";
import { groupBy, splitLines, type Choices, type EstimatorPackage } from "@/lib/estimator";

/**
 * Step 4: everything the package includes, by section. An item linked to a material
 * shows the option the customer picked, so the list always matches the estimate.
 */
export function ScopeList({
  pkg,
  choices,
  onCompare,
}: {
  pkg: EstimatorPackage;
  choices: Choices;
  onCompare: () => void;
}) {
  const sections = useMemo(() => groupBy(pkg.scope, (s) => s.section), [pkg]);
  const [open, setOpen] = useState<string | null>(sections[0]?.[0] ?? null);
  const materials = useMemo(() => new Map(pkg.materials.map((m) => [m.materialId, m])), [pkg]);

  if (!pkg.scope.length) return null;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-stone">
          {pkg.scope.length} items in {sections.length} sections for <b className="text-navy">{pkg.name}</b>
        </p>
        <button
          type="button"
          onClick={onCompare}
          className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-ink active:scale-95"
        >
          <Columns3 className="h-4 w-4" /> Compare {pkg.categoryLabel} packages
        </button>
      </div>

      <div className="space-y-3">
        {sections.map(([name, items], si) => {
          const isOpen = open === name;
          const upgradedHere = items.filter((s) => {
            const m = s.materialId ? materials.get(s.materialId) : undefined;
            return m && (choices[m.materialId] ?? m.options[0]?.optionNo) !== m.options[0]?.optionNo;
          }).length;
          return (
            <div
              key={name}
              className="animate-rise overflow-hidden rounded-3xl bg-white ring-1 ring-navy/5"
              style={{ "--i": Math.min(si, 8) } as React.CSSProperties}
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : name)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-4 p-5 text-left"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-navy font-display text-sm font-bold text-white">
                  {String(si + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">
                  <span className="block font-display font-bold text-navy">{name}</span>
                  <span className="text-xs text-stone">
                    {items.length} item{items.length === 1 ? "" : "s"}
                    {upgradedHere > 0 && <span className="font-semibold text-accent"> · {upgradedHere} upgraded</span>}
                  </span>
                </span>
                <ChevronDown className={`h-5 w-5 text-stone transition duration-500 ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <div className="accordion" data-open={isOpen}>
                <div>
                  <ul className="divide-y divide-navy/5 border-t border-navy/5">
                    {items.map((s, i) => {
                      const m = s.materialId ? materials.get(s.materialId) : undefined;
                      const first = m?.options[0];
                      const chosen = m ? (m.options.find((o) => o.optionNo === (choices[m.materialId] ?? first?.optionNo)) ?? first) : undefined;
                      const upgraded = Boolean(m && chosen && first && chosen.optionNo !== first.optionNo);
                      const lines = chosen ? [chosen.name, chosen.specification].filter(Boolean) : splitLines(s.includedText);
                      const excluded = /^(extra|not included|owner (scope|cost)|client)/i.test(lines[0] ?? "");
                      return (
                        <li key={`${s.item}-${i}`} className="grid gap-3 p-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-6">
                          <div>
                            <p className="font-semibold text-navy">{s.item}</p>
                            {s.description && <p className="mt-1 text-sm leading-relaxed text-stone">{s.description}</p>}
                          </div>
                          <div>
                            <div
                              className={`flex gap-3 rounded-2xl p-3 text-sm transition ${
                                upgraded ? "bg-accent/[0.07] ring-1 ring-accent/30" : excluded ? "bg-amber-50" : "bg-cream"
                              }`}
                            >
                              {upgraded ? (
                                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                              ) : excluded ? (
                                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                              ) : (
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                              )}
                              <span className="min-w-0">
                                {lines.map((l, li) => (
                                  <span key={li} className={li === 0 ? "block font-semibold text-ink" : "mt-0.5 block text-xs text-stone"}>
                                    {l}
                                  </span>
                                ))}
                                {upgraded && <span className="mt-1 inline-block rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold text-white">Upgraded</span>}
                              </span>
                            </div>
                            {s.note && (
                              <p className="mt-2 flex gap-2 text-xs text-amber-800">
                                <Info className="h-3.5 w-3.5 shrink-0" /> {s.note}
                              </p>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
