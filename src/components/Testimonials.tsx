"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import type { TestimonialItem } from "@/lib/data";

export function Testimonials({ items: testimonials }: { items: TestimonialItem[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = testimonials.length;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % total), 6500);
    return () => clearInterval(id);
  }, [paused, total]);

  const go = (d: number) => setIndex((i) => (i + d + total) % total);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Quote className="h-14 w-14 text-accent/40" strokeWidth={1.2} />
      <div className="relative mt-6 min-h-[16rem] md:min-h-[13rem]">
        {testimonials.map((t, i) => (
          <figure
            key={i}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-all duration-700 ${
              i === index ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
            }`}
          >
            <div className="flex gap-1 text-accent">
              {Array.from({ length: t.rating }).map((_, s) => (
                <Star key={s} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-5 font-display text-2xl leading-snug text-white md:text-3xl">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6">
              <span className="font-semibold text-white">{t.name}</span>
              {t.role && <span className="text-white/50"> · {t.role}</span>}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-10 flex items-center gap-6">
        <div className="flex gap-2">
          <button
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="grid h-12 w-12 place-items-center rounded-full border border-white/20 text-white transition hover:border-accent hover:bg-accent hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="grid h-12 w-12 place-items-center rounded-full border border-white/20 text-white transition hover:border-accent hover:bg-accent hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === index ? "w-10 bg-accent" : "w-4 bg-white/25"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
