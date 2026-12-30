"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Phone, Play } from "lucide-react";
import { heroSlides as builtInSlides, type HeroSlide } from "@/lib/content";
import { useSite } from "./SiteProvider";
import { WordReveal } from "./WordReveal";
import { Magnetic } from "./Motion";
import { BrandMark } from "./Brand";
import { hasIntro, usePageVisible, useReducedMotion } from "./useBrowser";

const DURATION = 7000; // ms per slide
const pad = (n: number) => String(n).padStart(2, "0");
/** Uploaded media from the admin panel, or the built-in clip named after the slide. */
const videoOf = (s: HeroSlide) => s.video || `/videos/${s.id}.mp4`;
const posterOf = (s: HeroSlide) => s.poster || `/videos/${s.id}.jpg`;


type State = { index: number; prev: number | null; dir: 1 | -1 };

export function HeroSlider({ as: Heading = "h1", slides = builtInSlides }: { as?: "h1" | "h2"; slides?: HeroSlide[] }) {
  const heroSlides = slides.length ? slides : builtInSlides;
  const count = heroSlides.length;
  const site = useSite();
  const [{ index, prev, dir }, setState] = useState<State>({ index: 0, prev: null, dir: 1 });
  const [userPaused, setUserPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const [started, setStarted] = useState(false);
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();

  const root = useRef<HTMLElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const touchX = useRef<number | null>(null);

  const go = (n: number, d?: 1 | -1) =>
    setState((s) => {
      const next = (n + count) % count;
      if (next === s.index) return s;
      return { index: next, prev: s.index, dir: d ?? (next > s.index ? 1 : -1) };
    });
  const next = () => setState((s) => ({ index: (s.index + 1) % count, prev: s.index, dir: 1 }));
  const back = () => setState((s) => ({ index: (s.index - 1 + count) % count, prev: s.index, dir: -1 }));

  // Hold the first slide's timer until the intro preloader has lifted.
  useEffect(() => {
    const t = setTimeout(() => setStarted(true), hasIntro() ? 1900 : 0);
    return () => clearTimeout(t);
  }, []);

  // Track whether the hero is on screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Videos: the current one plays (the previous keeps playing through the transition),
  // the next one preloads, and hidden ones pause once the wipe has finished.
  useEffect(() => {
    const list = videos.current;
    const active = inView && pageVisible && !reduced;
    const cur = list[index];
    if (cur) {
      cur.muted = true;
      if (active) cur.play().catch(() => {});
      else cur.pause();
    }
    const upcoming = list[(index + 1) % count];
    if (active && upcoming && upcoming.preload === "none") {
      upcoming.preload = "auto";
      upcoming.load();
    }
    if (!active) list.forEach((v) => v?.pause());
    const t = setTimeout(() => list.forEach((v, i) => i !== index && v?.pause()), 1500);
    return () => clearTimeout(t);
  }, [index, inView, pageVisible, reduced, count]);

  const autoplay = !reduced && started;
  const running = autoplay && !userPaused && !hovering && inView && pageVisible;
  const slide = heroSlides[index];
  const upcoming = heroSlides[(index + 1) % count];

  const progress = (i: number) =>
    i === index && autoplay ? (
      <span
        key={`p-${index}`}
        className="slide-progress absolute inset-0 rounded-full bg-accent"
        style={{ animationDuration: `${DURATION}ms`, animationPlayState: running ? "running" : "paused" }}
        onAnimationEnd={next}
      />
    ) : (
      <span
        className={`absolute inset-0 origin-left rounded-full bg-accent transition-transform duration-500 ${
          i === index ? "scale-x-100" : "scale-x-0"
        }`}
      />
    );

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="Our construction services"
      data-dir={dir}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || reduced) return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
        e.currentTarget.style.setProperty("--my", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.setProperty("--mx", "0");
        e.currentTarget.style.setProperty("--my", "0");
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") back();
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) (dx < 0 ? next : back)();
      }}
    >
      {/* ── Video layers ── */}
      <div className="absolute inset-0">
        {heroSlides.map((s, i) => (
          <div
            key={s.id}
            aria-hidden={i !== index}
            className={`hero-layer ${i === index ? "is-current" : i === prev ? "is-leaving" : ""}`}
          >
            <div className="hero-parallax">
              <video
                ref={(el) => {
                  videos.current[i] = el;
                }}
                className="hero-video h-full w-full object-cover"
                src={videoOf(s)}
                poster={posterOf(s)}
                muted
                loop
                playsInline
                preload="none"
              />
            </div>
          </div>
        ))}
        {prev !== null && <span key={`sweep-${index}`} aria-hidden className="hero-sweep" />}
        <div className="absolute inset-0 z-[3] bg-gradient-to-r from-ink/95 via-ink/60 to-ink/10" />
        <div className="absolute inset-0 z-[3] bg-gradient-to-t from-ink via-transparent to-ink/50" />
      </div>
      <BrandMark
        light
        className="animate-float pointer-events-none absolute -right-16 top-28 z-[4] hidden w-[24rem] opacity-[0.06] lg:block [--r:-8deg]"
      />

      {/* ── Slide content ── */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-10 pt-32 lg:px-8">
        <div className="grid w-full items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div className="hero-depth max-w-3xl">
          <div key={slide.id}>
            <span className="eyebrow eyebrow-light animate-fade-up [--d:150ms]">{slide.eyebrow}</span>
            <Heading className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-[4.75rem]">
              <WordReveal parts={slide.title} baseDelay={250} />
            </Heading>
            <p className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg [--d:600ms]">
              {slide.text}
            </p>
            <div className="animate-fade-up mt-9 flex flex-wrap items-center gap-4 [--d:750ms]">
              <Magnetic>
                <Link
                  href={slide.href}
                  className="btn-shine group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-semibold text-white shadow-[0_18px_40px_-15px_rgba(252,106,0,0.9)] transition hover:bg-accent-dark sm:px-8"
                >
                  {slide.cta}
                  <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <a
                href={site.phoneHref}
                className="group inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-4 font-semibold text-white backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-navy"
              >
                <Phone className="h-4 w-4" /> Free consultation
              </a>
            </div>
          </div>
          </div>

          {/* Next-up preview */}
          <button
            type="button"
            onClick={next}
            aria-label={`Next: ${upcoming.service}`}
            className="animate-fade-up group relative hidden w-64 overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-3 text-left backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-accent lg:block [--d:900ms]"
          >
            <span className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-ink-3">
              <Image
                key={upcoming.id}
                src={posterOf(upcoming)}
                alt=""
                fill
                sizes="256px"
                className="animate-swap object-cover transition duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 grid place-items-center bg-ink/30 opacity-0 transition duration-500 group-hover:opacity-100">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-white">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </span>
            </span>
            <span className="mt-3 flex items-center justify-between px-1 pb-1">
              <span>
                <span className="block text-[0.65rem] font-bold uppercase tracking-[0.25em] text-accent-light">
                  Up next
                </span>
                <span key={upcoming.id} className="animate-swap block font-display text-lg font-bold text-white">
                  {upcoming.service}
                </span>
              </span>
              <span className="font-display text-sm text-white/50">{pad(((index + 1) % count) + 1)}</span>
            </span>
          </button>
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="relative z-10 border-t border-white/10 bg-ink/50 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-5 px-5 py-4 lg:gap-8 lg:px-8">
          <p className="flex shrink-0 items-baseline gap-1 font-display text-white" aria-live="off">
            <span className="inline-block overflow-hidden">
              <span key={index} className="animate-count block text-3xl font-bold">
                {pad(index + 1)}
              </span>
            </span>
            <span className="text-sm text-white/40">/ {pad(count)}</span>
          </p>

          {/* Desktop: service tabs */}
          <div
            className="hidden flex-1 grid-cols-6 gap-4 lg:grid"
            role="tablist"
            aria-label="Choose a service"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
          >
            {heroSlides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Slide ${i + 1}: ${s.service}`}
                onClick={() => go(i)}
                className="group text-left"
              >
                <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/15">{progress(i)}</span>
                <span
                  className={`mt-3 flex items-center gap-2 text-sm font-semibold transition-colors duration-500 ${
                    i === index ? "text-white" : "text-white/45 group-hover:text-white/80"
                  }`}
                >
                  <span className={`font-display text-xs ${i === index ? "text-accent" : ""}`}>{pad(i + 1)}</span>
                  {s.service}
                </span>
              </button>
            ))}
          </div>

          {/* Mobile: progress segments + current name */}
          <div className="flex min-w-0 flex-1 flex-col gap-2 lg:hidden">
            <span key={slide.id} className="animate-swap truncate text-sm font-semibold text-white">
              {slide.service}
            </span>
            <div className="flex gap-1.5">
              {heroSlides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Slide ${i + 1}: ${s.service}`}
                  onClick={() => go(i)}
                  className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/20"
                >
                  {progress(i)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {autoplay && (
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
                className="hidden h-11 w-11 place-items-center rounded-full border border-white/20 text-white/80 transition hover:border-white hover:text-white sm:grid"
              >
                {userPaused ? <Play className="h-4 w-4 fill-current" /> : <Pause className="h-4 w-4 fill-current" />}
              </button>
            )}
            <button
              type="button"
              onClick={back}
              aria-label="Previous slide"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition hover:border-accent hover:bg-accent"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="grid h-11 w-11 place-items-center rounded-full bg-white text-navy transition hover:bg-accent hover:text-white"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
