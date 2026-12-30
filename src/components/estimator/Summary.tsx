"use client";

import { useState } from "react";
import { ArrowRight, FileText, Phone, Sparkles } from "lucide-react";
import { AnimatedNumber } from "@/components/solar/AnimatedNumber";
import { inr, inrShort, type EstimatorPackage, type PricedLine } from "@/lib/estimator";

/**
 * Step 5: the live result. Base rate, each upgrade with its extra rate, final rate and
 * total. The total glows briefly whenever it changes.
 */
export function Summary({
  pkg,
  area,
  lines,
  upgrades,
  finalRate,
  total,
  disclaimer,
  phoneHref,
  onQuote,
}: {
  pkg: EstimatorPackage | null;
  area: number;
  lines: PricedLine[];
  upgrades: number;
  finalRate: number;
  total: number;
  disclaimer: string;
  phoneHref: string;
  onQuote: () => void;
}) {
  const [showAll, setShowAll] = useState(false);
  const upgraded = lines.filter((l) => l.upgraded);
  const shown = showAll ? upgraded : upgraded.slice(0, 5);
  const basePct = finalRate > 0 && pkg ? (pkg.rate / finalRate) * 100 : 100;
  const ready = Boolean(pkg) && area > 0;

  return (
    <div className="overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_80px_-40px_rgba(1,1,124,0.55)] ring-1 ring-navy/5">
      <div className="relative overflow-hidden bg-gradient-to-br from-ink via-navy to-ink-3 p-6 text-white md:p-7">
        <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-accent/35 blur-3xl" />
        <p className="relative text-xs font-semibold uppercase tracking-[0.25em] text-white/60">Your estimate</p>
        <p className="relative mt-2 font-display text-lg font-bold">{pkg?.name ?? "Choose a package"}</p>
        {pkg?.tagline && <p className="relative text-sm text-white/60">{pkg.tagline}</p>}

        <div key={total} className="animate-flash relative mt-5 rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10">
          <p className="text-xs uppercase tracking-[0.2em] text-white/55">Estimated total</p>
          <p className="mt-1 font-display text-4xl font-extrabold tracking-tight text-white md:text-[2.6rem]">
            {ready ? <AnimatedNumber value={total} format={inrShort} duration={600} /> : "₹ -"}
          </p>
          <p className="mt-1 text-sm text-white/60">{ready ? <AnimatedNumber value={total} format={inr} duration={600} /> : "Enter the area to see the total"}</p>
        </div>

        <div className="relative mt-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/55">Final rate</p>
            <p className="font-display text-2xl font-bold text-accent-light">
              <AnimatedNumber value={finalRate} format={inr} duration={450} />
              <span className="text-sm font-semibold text-white/60"> / sq ft</span>
            </p>
          </div>
          <p className="text-right text-sm text-white/60">
            × {area > 0 ? area.toLocaleString("en-IN", { maximumFractionDigits: 2 }) : 0} sq ft
          </p>
        </div>
        {/* Base vs upgrades, as a share of the final rate */}
        <div className="relative mt-4 flex h-2.5 overflow-hidden rounded-full bg-white/10" aria-hidden>
          <span className="h-full bg-white/70 transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ width: `${basePct}%` }} />
          <span className="h-full bg-gradient-to-r from-accent to-accent-light transition-[width] duration-700" style={{ width: `${100 - basePct}%` }} />
        </div>
        <div className="relative mt-2 flex justify-between text-[11px] text-white/55">
          <span>Package {pkg ? inr(pkg.rate) : "-"}</span>
          <span>Upgrades +{inr(upgrades)}</span>
        </div>
      </div>

      <div className="p-6 md:p-7">
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-stone">Package rate</dt>
            <dd className="font-semibold text-navy">{pkg ? `${inr(pkg.rate)}/sq ft` : "-"}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-stone">Upgrades</dt>
            <dd className="font-semibold text-navy">
              {upgraded.length ? `${upgraded.length} · +${inr(upgrades)}/sq ft` : "None (all included)"}
            </dd>
          </div>
        </dl>

        {upgraded.length > 0 && (
          <ul className="mt-4 space-y-2 border-t border-dashed border-navy/10 pt-4">
            {shown.map((l, i) => (
              <li key={l.material.materialId} className="animate-rise flex items-start justify-between gap-3 text-sm" style={{ "--i": i } as React.CSSProperties}>
                <span className="min-w-0">
                  <span className="block text-xs text-stone">{l.material.name}</span>
                  <span className="block truncate font-medium text-ink">{l.option.name}</span>
                </span>
                <span className={`shrink-0 font-semibold ${l.option.extra ? "text-accent-dark" : "text-emerald-700"}`}>
                  {l.option.extra ? `+${inr(l.option.extra)}` : "Same rate"}
                </span>
              </li>
            ))}
            {upgraded.length > 5 && (
              <li>
                <button type="button" onClick={() => setShowAll((v) => !v)} className="text-sm font-semibold text-accent hover:underline">
                  {showAll ? "Show fewer" : `Show all ${upgraded.length} upgrades`}
                </button>
              </li>
            )}
          </ul>
        )}

        <button
          type="button"
          onClick={onQuote}
          disabled={!ready}
          className="btn-shine group mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-accent px-6 py-4 font-semibold text-white shadow-[0_18px_40px_-15px_rgba(252,106,0,0.9)] transition hover:bg-accent-dark active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FileText className="h-5 w-5" /> Get my detailed quotation
          <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
        </button>
        <a
          href={phoneHref}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-navy/15 px-6 py-3 text-sm font-semibold text-navy transition hover:border-navy hover:bg-navy hover:text-white"
        >
          <Phone className="h-4 w-4" /> Talk to our engineer
        </a>
        <p className="mt-5 flex gap-2 text-xs leading-relaxed text-stone">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" /> {disclaimer} Extra charges are not included.
        </p>
      </div>
    </div>
  );
}
