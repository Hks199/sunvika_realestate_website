"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { segments, type Segment } from "@/lib/solar";
import { SegmentToggle } from "./SegmentToggle";
import { useSegment } from "./useSegment";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function SegmentShowcase() {
  const [segment, setSegment] = useSegment();
  const s = segments[segment];

  return (
    <div>
      <div className="flex justify-center">
        <SegmentToggle value={segment} onChange={setSegment} />
      </div>

      <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Photos cross-fade with a gentle zoom */}
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-sand shadow-[0_40px_80px_-40px_rgba(1,1,124,0.55)]">
            {(Object.keys(segments) as Segment[]).map((key) => (
              <Image
                key={key}
                src={segments[key].image}
                alt={segments[key].title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={`object-cover transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  key === segment ? "scale-100 opacity-100" : "scale-110 opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <p key={segment} className="animate-swap absolute bottom-16 left-6 right-6 font-display text-2xl font-bold text-white">
              {s.tagline}
            </p>
          </div>
          {/* Floating facts */}
          <div
            key={`facts-${segment}`}
            className="animate-swap relative -mt-10 mx-4 grid grid-cols-3 divide-x divide-navy/10 rounded-2xl bg-white p-4 shadow-[0_25px_50px_-25px_rgba(1,1,124,0.45)] sm:mx-8 [--d:150ms]"
          >
            {s.facts.map((f) => (
              <div key={f.label} className="px-2 text-center sm:px-4">
                <p className="font-display text-base font-bold text-navy sm:text-xl">{f.value}</p>
                <p className="mt-1 text-[0.7rem] leading-tight text-stone sm:text-xs">{f.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div key={segment}>
          <span className="eyebrow animate-swap">{s.label} solar</span>
          <h3 className="animate-swap mt-4 font-display text-4xl text-navy md:text-5xl" style={d(60)}>
            {s.title}
          </h3>
          <p className="animate-swap mt-5 text-lg leading-relaxed text-stone" style={d(120)}>
            {s.text}
          </p>
          <ul className="mt-8 space-y-4">
            {s.points.map((p, i) => (
              <li key={p} className="animate-swap flex items-start gap-3 font-medium text-ink" style={d(180 + i * 70)}>
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <Link
            href="#quote"
            className="animate-swap btn-shine group mt-10 inline-flex items-center gap-3 rounded-full bg-navy px-8 py-4 font-semibold text-white transition hover:bg-ink"
            style={d(480)}
          >
            Get a {s.label.toLowerCase()} quote
            <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Popular system sizes */}
      <div key={`pk-${segment}`} className="mt-20 grid gap-6 md:grid-cols-3">
        {s.packages.map((p, i) => (
          <div
            key={p.size}
            className="animate-swap group relative overflow-hidden rounded-3xl border border-navy/10 bg-white p-8 transition duration-500 hover:-translate-y-2 hover:border-transparent hover:shadow-[0_30px_60px_-30px_rgba(1,1,124,0.5)]"
            style={d(i * 110)}
          >
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-br from-navy to-ink transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">Popular size</p>
              <p className="mt-4 font-display text-5xl font-extrabold text-navy transition-colors duration-500 group-hover:text-white">
                {p.size}
              </p>
              <p className="mt-3 font-semibold text-ink transition-colors duration-500 group-hover:text-white">{p.fit}</p>
              <p className="mt-1 text-sm text-stone transition-colors duration-500 group-hover:text-white/60">
                Generates {p.units}
              </p>
              <span className="mt-6 block h-0.5 w-10 bg-accent transition-all duration-700 group-hover:w-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
