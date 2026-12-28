"use client";

import { useEffect, useRef } from "react";
import { solarSteps } from "@/lib/solar";
import { Icon } from "../Icon";

/** Vertical timeline whose line fills as you scroll; each step lights up as the line reaches it. */
export function SolarTimeline() {
  const root = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const line = window.innerHeight * 0.6; // the "pen" sits at 60% of the viewport
      const p = Math.min(1, Math.max(0, (line - rect.top) / rect.height));
      if (fill.current) fill.current.style.transform = `scaleY(${p})`;
      el.querySelectorAll<HTMLElement>("[data-step]").forEach((step) => {
        const top = step.offsetTop + 28; // dot centre
        step.classList.toggle("is-active", p * rect.height >= top);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol ref={root} className="relative mx-auto max-w-5xl">
      {/* Track + fill */}
      <span aria-hidden className="absolute bottom-0 left-7 top-0 w-0.5 -translate-x-1/2 rounded-full bg-navy/10 md:left-1/2" />
      <span
        ref={fill}
        aria-hidden
        className="absolute bottom-0 left-7 top-0 w-0.5 -translate-x-1/2 origin-top scale-y-0 rounded-full bg-gradient-to-b from-accent via-accent to-navy md:left-1/2"
      />

      {solarSteps.map((s, i) => {
        const right = i % 2 === 1;
        return (
          <li
            key={s.title}
            data-step
            className={`timeline-step group relative pb-14 pl-20 last:pb-0 md:w-1/2 md:pl-0 ${
              right ? "md:ml-auto md:pl-16" : "md:pr-16 md:text-right"
            }`}
          >
            <span
              className={`timeline-dot absolute left-7 top-0 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full border-2 border-navy/15 bg-white text-navy/40 ${
                right ? "md:left-0" : "md:left-full"
              }`}
            >
              <Icon name={s.icon} className="h-6 w-6" strokeWidth={1.6} />
            </span>
            <div className="timeline-card rounded-3xl border border-navy/10 bg-white p-7 shadow-[0_20px_40px_-30px_rgba(1,1,124,0.35)]">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">Step {String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-display text-2xl text-navy">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-stone">{s.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
