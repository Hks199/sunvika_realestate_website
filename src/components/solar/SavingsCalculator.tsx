"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Info, Leaf, SolarPanel, Sun } from "lucide-react";
import { calc, residentialSubsidy, type Segment } from "@/lib/solar";
import { AnimatedNumber } from "./AnimatedNumber";
import { SegmentToggle } from "./SegmentToggle";
import { useSegment } from "./useSegment";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const inrShort = (n: number) =>
  n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(2)} L` : inr(n);
const int = (n: number) => Math.round(n).toLocaleString("en-IN");
const one = (n: number) => n.toFixed(1);

const chips: Record<Segment, number[]> = {
  residential: [2000, 3000, 5000, 8000, 12000],
  commercial: [50000, 150000, 300000, 600000],
};

const TILES = 30;

function estimate(segment: Segment, bill: number) {
  const cfg = calc[segment];
  const units = bill / cfg.tariff;
  const raw = units / calc.unitsPerKwMonth;
  const kw = Math.max(1, segment === "residential" ? Math.ceil(raw * 2) / 2 : Math.ceil(raw));
  const panels = Math.ceil((kw * 1000) / calc.panelWatt);
  const cost = kw * cfg.costPerKw;
  const subsidy = segment === "residential" ? residentialSubsidy(kw) : 0;
  const net = cost - subsidy;
  const monthly = Math.min(kw * calc.unitsPerKwMonth, units) * cfg.tariff * calc.billOffset;
  const annual = monthly * 12;
  const co2 = (kw * calc.unitsPerKwMonth * 12 * calc.kgCo2PerUnit) / 1000;
  return {
    kw,
    panels,
    area: kw * calc.sqftPerKw,
    cost,
    subsidy,
    net,
    monthly,
    annual,
    newBill: Math.max(0, bill - monthly),
    payback: net / annual,
    lifetime: annual * 25 * 0.92 - net, // ~8% average output loss over 25 years
    co2,
    trees: (co2 * 1000) / calc.kgCo2PerTreeYear,
  };
}

export function SavingsCalculator() {
  const [segment, setSegment] = useSegment();
  const [bills, setBills] = useState<Record<Segment, number>>({
    residential: calc.residential.initial,
    commercial: calc.commercial.initial,
  });
  const cfg = calc[segment];
  const bill = bills[segment];
  const r = estimate(segment, bill);
  const pct = ((bill - cfg.min) / (cfg.max - cfg.min)) * 100;
  const setBill = (v: number) => setBills((b) => ({ ...b, [segment]: v }));

  const perTile = Math.max(1, Math.ceil(r.panels / TILES));
  const lit = Math.ceil(r.panels / perTile);

  const metrics = [
    { label: "Recommended system", value: r.kw, format: (n: number) => `${segment === "residential" ? one(n) : int(n)} kW` },
    { label: "Solar panels", value: r.panels, format: (n: number) => `${int(n)} × ${calc.panelWatt}W` },
    { label: "Roof area needed", value: r.area, format: (n: number) => `${int(n)} sq ft` },
    { label: "Payback period", value: r.payback, format: (n: number) => `${one(n)} years` },
  ];

  return (
    <div className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-[0_50px_100px_-40px_rgba(0,0,0,0.6)] backdrop-blur lg:grid-cols-[0.95fr_1.05fr]">
      {/* ── Inputs ── */}
      <div className="relative border-b border-white/10 p-8 md:p-12 lg:border-b-0 lg:border-r">
        <SegmentToggle value={segment} onChange={setSegment} light />

        <label htmlFor="bill" className="mt-10 block text-sm font-semibold uppercase tracking-[0.2em] text-white/55">
          Average monthly electricity bill
        </label>
        <p className="mt-3 font-display text-5xl font-extrabold text-white md:text-6xl">
          <AnimatedNumber value={bill} format={inr} duration={350} />
        </p>
        <input
          id="bill"
          type="range"
          min={cfg.min}
          max={cfg.max}
          step={cfg.step}
          value={bill}
          onChange={(e) => setBill(Number(e.target.value))}
          className="range mt-8"
          style={{ "--p": `${pct}%` } as React.CSSProperties}
          aria-valuetext={inr(bill)}
        />
        <div className="mt-3 flex justify-between text-xs text-white/40">
          <span>{inrShort(cfg.min)}</span>
          <span>{inrShort(cfg.max)}+</span>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {chips[segment].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setBill(c)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition duration-300 ${
                c === bill
                  ? "border-accent bg-accent text-white"
                  : "border-white/15 text-white/70 hover:border-accent hover:text-white"
              }`}
            >
              {inrShort(c)}
            </button>
          ))}
        </div>

        {/* Bill comparison */}
        <div className="mt-10 space-y-5">
          <div>
            <div className="flex justify-between text-sm">
              <span className="text-white/60">Current bill</span>
              <span className="font-semibold text-white">
                <AnimatedNumber value={bill} format={inr} />
              </span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-full rounded-full bg-white/35" />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm">
              <span className="text-white/60">With Sunvika Solar</span>
              <span className="font-semibold text-accent-light">
                <AnimatedNumber value={r.newBill} format={inr} />
              </span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent to-accent-light transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ width: `${Math.max(4, (r.newBill / bill) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        <p className="mt-10 flex gap-2 text-xs leading-relaxed text-white/40">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          Indicative estimate assuming ₹{cfg.tariff}/unit and ~{calc.unitsPerKwMonth} units per kW per month.
          {segment === "residential" && " Subsidy as per current PM Surya Ghar guidelines."} Your final quote follows
          a free site survey.
        </p>
      </div>

      {/* ── Results ── */}
      <div className="relative overflow-hidden p-8 md:p-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
        <p className="relative flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent-light">
          <Sun className="h-4 w-4 animate-[spin_12s_linear_infinite]" /> You could save
        </p>
        <p className="relative mt-3 font-display text-5xl font-extrabold text-white md:text-6xl">
          <AnimatedNumber value={r.annual} format={inrShort} />
          <span className="ml-2 text-xl font-semibold text-white/50">/ year</span>
        </p>
        <p className="relative mt-2 text-white/60">
          That is <AnimatedNumber value={r.lifetime} format={inrShort} /> over 25 years, after the cost of the system.
        </p>

        <div className="relative mt-10 grid grid-cols-2 gap-3">
          {metrics.map((m) => (
            <div key={m.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-500 hover:border-accent/50 hover:bg-white/10">
              <p className="text-xs text-white/50">{m.label}</p>
              <p className="mt-2 font-display text-xl font-bold text-white md:text-2xl">
                <AnimatedNumber value={m.value} format={m.format} />
              </p>
            </div>
          ))}
          <div className="col-span-2 rounded-2xl border border-accent/30 bg-accent/10 p-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs text-white/60">Investment{segment === "residential" ? " after subsidy" : ""}</p>
                <p className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
                  <AnimatedNumber value={r.net} format={inrShort} />
                </p>
              </div>
              {segment === "residential" && (
                <p className="text-right text-sm text-white/60">
                  Subsidy
                  <span className="block font-display text-xl font-bold text-accent-light">
                    − <AnimatedNumber value={r.subsidy} format={inr} />
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Roof preview: tiles light up with system size */}
        <div className="relative mt-8 flex flex-col gap-5 rounded-2xl border border-white/10 bg-ink/40 p-5 sm:flex-row sm:items-center">
          <div className="grid shrink-0 grid-cols-10 gap-1" aria-hidden>
            {Array.from({ length: TILES }, (_, i) => (
              <span
                key={i}
                className={`h-5 w-4 rounded-[3px] transition-all duration-500 ${
                  i < lit
                    ? "scale-100 bg-gradient-to-b from-[#4d5bd6] to-navy shadow-[0_0_10px_rgba(77,91,214,0.6)]"
                    : "scale-90 bg-white/10"
                }`}
                style={{ transitionDelay: `${i * 12}ms` }}
              />
            ))}
          </div>
          <div className="text-sm text-white/60">
            <p className="flex items-center gap-2 font-semibold text-white">
              <SolarPanel className="h-4 w-4 text-accent" /> Your roof preview
            </p>
            {perTile > 1 ? `Each tile ≈ ${perTile} panels.` : "Each tile is one panel."}
            <p className="mt-2 flex items-center gap-2 text-emerald-300">
              <Leaf className="h-4 w-4" />
              <span>
                <AnimatedNumber value={r.co2} format={one} /> t CO₂ / year ≈ <AnimatedNumber value={r.trees} format={int} /> trees
              </span>
            </p>
          </div>
        </div>

        <Link
          href="#quote"
          className="btn-shine group relative mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 font-semibold text-white shadow-[0_18px_40px_-15px_rgba(252,106,0,0.9)] transition hover:bg-accent-dark"
        >
          Get my exact quote <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
