"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { BadgePercent, Check, Layers3, Sparkles } from "lucide-react";
import { inr, type EstimatorOverview, type PackageSummary } from "@/lib/estimator";

const TIER_STYLE = [
  { ring: "from-sky-400/70 to-navy/70", chip: "bg-sky-100 text-sky-800" },
  { ring: "from-accent to-accent-light", chip: "bg-orange-100 text-orange-800" },
  { ring: "from-amber-300 via-accent to-navy", chip: "bg-amber-100 text-amber-900" },
];

/** Step 1: category tabs (with a sliding highlight) and one card per tier. */
export function PackagePicker({
  data,
  categoryKey,
  packageId,
  onCategory,
  onPackage,
  onPrefetch,
}: {
  data: EstimatorOverview;
  categoryKey: string;
  packageId: string;
  onCategory: (key: string) => void;
  onPackage: (id: string) => void;
  onPrefetch: (id: string) => void;
}) {
  const tabs = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0 });

  // Slide the highlight under the active tab (and keep it there on resize).
  useLayoutEffect(() => {
    const el = tabs.current?.querySelector<HTMLElement>(`[data-key="${categoryKey}"]`);
    if (!el) return;
    // ResizeObserver also fires once as soon as it starts observing.
    const ro = new ResizeObserver(() => setPill({ left: el.offsetLeft, width: el.offsetWidth }));
    ro.observe(el);
    return () => ro.disconnect();
  }, [categoryKey]);

  const packages = data.packages.filter((p) => p.categoryKey === categoryKey);
  const saving = categoryKey === "grey-finish" ? data.combinedSavings : [];

  return (
    <div>
      <div className="scrollbar-none -mx-5 overflow-x-auto px-5">
        <div
          ref={tabs}
          role="tablist"
          aria-label="Construction type"
          className="relative inline-flex min-w-full gap-1 rounded-2xl bg-white p-1.5 shadow-[0_20px_50px_-30px_rgba(1,1,124,0.45)] ring-1 ring-navy/5 sm:min-w-0"
        >
          <span
            aria-hidden
            className="absolute inset-y-1.5 rounded-xl bg-navy shadow-lg transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ left: pill.left, width: pill.width }}
          />
          {data.categories.map((c) => {
            const active = c.key === categoryKey;
            return (
              <button
                key={c.key}
                data-key={c.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategory(c.key)}
                className={`relative z-10 flex-1 whitespace-nowrap rounded-xl px-4 py-3 text-left transition-colors duration-300 sm:flex-none sm:px-6 ${
                  active ? "text-white" : "text-navy hover:bg-sand"
                }`}
              >
                <span className="block font-display text-sm font-bold sm:text-base">{c.label}</span>
                <span className={`block text-xs ${active ? "text-white/70" : "text-stone"}`}>from {inr(c.fromRate)}/sq ft</span>
              </button>
            );
          })}
        </div>
      </div>

      {saving.length > 0 && (
        <p key={`saving-${categoryKey}`} className="animate-rise mt-5 inline-flex flex-wrap items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm text-emerald-800 ring-1 ring-emerald-200">
          <BadgePercent className="h-4 w-4" />
          Taking grey and finish together saves{" "}
          {saving.map((s, i) => (
            <b key={s.tier}>
              {inr(s.saving)}/sq ft on {s.tier}
              {i < saving.length - 1 ? "," : ""}
            </b>
          ))}
        </p>
      )}

      <div key={`tiers-${categoryKey}`} role="radiogroup" aria-label="Package" className="mt-6 grid gap-5 md:grid-cols-3">
        {packages.map((p, i) => (
          <TierCard
            key={p.packageId}
            pkg={p}
            index={i}
            selected={p.packageId === packageId}
            onSelect={() => onPackage(p.packageId)}
            onPrefetch={() => onPrefetch(p.packageId)}
          />
        ))}
      </div>
    </div>
  );
}

function TierCard({
  pkg,
  index,
  selected,
  onSelect,
  onPrefetch,
}: {
  pkg: PackageSummary;
  index: number;
  selected: boolean;
  onSelect: () => void;
  onPrefetch: () => void;
}) {
  const style = TIER_STYLE[Math.min(index, TIER_STYLE.length - 1)]!;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      onPointerEnter={onPrefetch}
      onFocus={onPrefetch}
      className={`animate-rise group relative flex flex-col rounded-3xl p-[2px] text-left transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 ${
        selected ? `bg-gradient-to-br ${style.ring} shadow-[0_30px_60px_-25px_rgba(252,106,0,0.55)]` : "bg-navy/10 hover:bg-navy/25"
      }`}
      style={{ "--i": index } as React.CSSProperties}
    >
      <span className="flex h-full flex-col rounded-[calc(1.5rem-2px)] bg-white p-6">
        <span className="flex items-start justify-between gap-3">
          <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${style.chip}`}>{pkg.tier}</span>
          <span
            className={`grid h-7 w-7 place-items-center rounded-full border-2 transition duration-300 ${
              selected ? "border-accent bg-accent text-white" : "border-navy/15 text-transparent group-hover:border-accent/60"
            }`}
          >
            {selected && <Check className="animate-pop h-4 w-4" strokeWidth={3} />}
          </span>
        </span>
        {pkg.tagline && <span className="mt-5 font-display text-xl font-bold text-navy">{pkg.tagline}</span>}
        <span className="mt-1 text-sm text-stone">{pkg.name}</span>
        <span className="mt-5 flex items-baseline gap-1">
          <span className="font-display text-4xl font-extrabold text-navy">{inr(pkg.rate)}</span>
          <span className="text-sm text-stone">/ sq ft</span>
        </span>
        {pkg.maxRate > pkg.rate && (
          <span className="mt-1 text-xs text-stone">
            up to {inr(pkg.maxRate)} with every upgrade
          </span>
        )}
        {pkg.bestFor && (
          <span className="mt-5 flex gap-2 rounded-2xl bg-cream p-3 text-sm leading-snug text-ink/80">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {pkg.bestFor}
          </span>
        )}
        <span className="mt-auto flex items-center gap-2 pt-5 text-xs font-semibold text-stone">
          <Layers3 className="h-4 w-4 text-navy/50" />
          {pkg.materialCount} materials · {pkg.optionCount} options · {pkg.scopeCount} scope items
        </span>
      </span>
    </button>
  );
}
