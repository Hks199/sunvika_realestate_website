"use client";

import { Minus, Plus, Ruler } from "lucide-react";

const QUICK = [800, 1000, 1200, 1500, 2000, 2500, 3000, 4000];
const MIN = 300;
const MAX = 10_000;
const STEP = 50;

/** Step 2: built-up area. Typed freely (any value above 0), or picked with the slider and chips. */
export function AreaInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const n = Number(value);
  const valid = value.trim() !== "" && Number.isFinite(n) && n > 0 && n <= 1_000_000;
  const slider = Math.min(MAX, Math.max(MIN, valid ? n : MIN));
  const pct = ((slider - MIN) / (MAX - MIN)) * 100;
  const nudge = (d: number) => onChange(String(Math.max(STEP, Math.round(((valid ? n : 0) + d) / STEP) * STEP)));

  return (
    <div className="rounded-3xl bg-white p-6 shadow-[0_30px_60px_-40px_rgba(1,1,124,0.5)] ring-1 ring-navy/5 md:p-8">
      <label htmlFor="area" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-stone">
        <Ruler className="h-4 w-4 text-accent" /> Built-up area
      </label>
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => nudge(-STEP)}
          aria-label="Decrease area"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sand text-navy transition hover:bg-navy hover:text-white active:scale-90"
        >
          <Minus className="h-5 w-5" />
        </button>
        <div
          className={`flex min-w-0 flex-1 items-baseline gap-2 rounded-2xl border-2 px-4 py-2 transition ${
            valid ? "border-navy/10 focus-within:border-accent" : "border-red-300 bg-red-50/40"
          }`}
        >
          <input
            id="area"
            inputMode="decimal"
            autoComplete="off"
            value={value}
            onChange={(e) => onChange(e.target.value.replace(/[^\d.]/g, "").slice(0, 9))}
            aria-invalid={!valid}
            aria-describedby="area-help"
            className="w-full min-w-0 bg-transparent font-display text-4xl font-extrabold text-navy outline-none md:text-5xl"
          />
          <span className="shrink-0 text-lg font-semibold text-stone">sq ft</span>
        </div>
        <button
          type="button"
          onClick={() => nudge(STEP)}
          aria-label="Increase area"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sand text-navy transition hover:bg-navy hover:text-white active:scale-90"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>
      <p id="area-help" className={`mt-2 text-sm ${valid ? "text-stone" : "font-semibold text-red-600"}`}>
        {valid ? "Total built-up area of all floors." : "Enter the area in sq ft (a number above 0)."}
      </p>

      <input
        type="range"
        min={MIN}
        max={MAX}
        step={STEP}
        value={slider}
        onChange={(e) => onChange(e.target.value)}
        className="range range-light mt-6"
        style={{ "--p": `${pct}%` } as React.CSSProperties}
        aria-label="Built-up area slider"
        aria-valuetext={`${slider} sq ft`}
      />
      <div className="mt-2 flex justify-between text-xs text-stone">
        <span>{MIN.toLocaleString("en-IN")}</span>
        <span>{MAX.toLocaleString("en-IN")}+ sq ft</span>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {QUICK.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => onChange(String(q))}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition duration-300 active:scale-95 ${
              n === q ? "border-accent bg-accent text-white shadow-md" : "border-navy/15 text-navy hover:border-accent hover:text-accent"
            }`}
          >
            {q.toLocaleString("en-IN")}
          </button>
        ))}
      </div>
    </div>
  );
}
