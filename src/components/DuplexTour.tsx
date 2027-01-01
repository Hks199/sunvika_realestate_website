"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { duplexScenes as scenes } from "@/lib/duplex";
import { Magnetic } from "./Motion";
import { hasIntro, usePageVisible, useReducedMotion } from "./useBrowser";

const DWELL = 7000; // ms on each scene before the tour moves on
const FADE = 1600; // crossfade between scenes (matches .duplex-scene in globals.css)
const count = scenes.length;
const pad = (n: number) => String(n).padStart(2, "0");
const mod = (i: number) => ((i % count) + count) % count;

/**
 * Duplex walkthrough: a big modern duplex presented room by room, in walking order.
 * Each scene fades in while a slow camera move (zoom, pan or tilt) plays, the view follows
 * the pointer a little, and the tour moves on by itself. Room tabs, arrows and the keyboard
 * jump to any scene; it pauses when off screen, when the tab is hidden, or on request.
 */
export function DuplexTour() {
  // `visit` changes on every scene change, so the new scene's layer mounts fresh (its camera
  // move starts from the beginning) while the one being left stays underneath, frozen.
  const [view, setView] = useState({ index: 0, previous: -1, visit: 0 });
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [started, setStarted] = useState(false);
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();
  const section = useRef<HTMLElement>(null);
  const parallax = useRef<HTMLDivElement>(null);

  const { index, previous, visit } = view;
  const scene = scenes[index];
  const autoplay = started && !reduced;
  const running = autoplay && !userPaused && inView && pageVisible;

  const goTo = (i: number) =>
    setView((v) => (mod(i) === v.index ? v : { index: mod(i), previous: v.index, visit: v.visit + 1 }));

  // Start once the intro preloader has lifted.
  useEffect(() => {
    const t = setTimeout(() => setStarted(true), hasIntro() ? 1900 : 0);
    return () => clearTimeout(t);
  }, []);

  // Pause while the section is off screen.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The view leans gently towards the pointer.
  useEffect(() => {
    const root = section.current;
    const layer = parallax.current;
    if (!root || !layer || reduced) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = root.getBoundingClientRect();
      layer.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
      layer.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    };
    const leave = () => {
      layer.style.setProperty("--px", "0");
      layer.style.setProperty("--py", "0");
    };
    root.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
    };
  }, [reduced]);

  const progress = (i: number) =>
    i === index && autoplay ? (
      <span
        key={`p-${visit}`}
        className="slide-progress absolute inset-0 rounded-full bg-accent"
        style={{ animationDuration: `${DWELL}ms`, animationPlayState: running ? "running" : "paused" }}
        onAnimationEnd={() => goTo(index + 1)}
      />
    ) : (
      <span
        className={`absolute inset-0 origin-left rounded-full bg-accent transition-transform duration-500 ${
          i === index ? "scale-x-100" : "scale-x-0"
        }`}
      />
    );

  const layer = (i: number, state: "current" | "previous" | "next", key: string) => {
    const s = scenes[i];
    return (
      <div key={key} data-state={state} className="duplex-scene absolute inset-0 overflow-hidden" aria-hidden={state !== "current"}>
        <div data-move={s.move} className="duplex-cam absolute inset-0">
          <Image
            src={s.image}
            alt={state === "current" ? `${s.name}: ${s.text}` : ""}
            fill
            // The camera zooms in up to ~22%, so ask for a wider image to stay sharp.
            sizes="125vw"
            quality={80}
            priority={i === 0}
            className="object-cover"
            style={{ objectPosition: s.focus ?? "50% 50%" }}
          />
        </div>
      </div>
    );
  };

  return (
    <section
      ref={section}
      aria-roledescription="carousel"
      aria-label="Duplex walkthrough"
      className="relative flex h-[100svh] min-h-[620px] select-none flex-col overflow-hidden bg-ink"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") goTo(index + 1);
        if (e.key === "ArrowLeft") goTo(index - 1);
      }}
    >
      {/* Scenes */}
      <div className="absolute inset-0 overflow-hidden" data-paused={!running} style={{ ["--dwell" as string]: `${DWELL + FADE}ms` }}>
        <div ref={parallax} className="duplex-parallax absolute inset-0">
          {previous >= 0 && previous !== index && layer(previous, "previous", `v${visit - 1}`)}
          {layer(index, "current", `v${visit}`)}
          {/* The next scene loads in advance, unseen, so the crossfade is never blank. */}
          {layer(mod(index + 1), "next", `pre-${mod(index + 1)}`)}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/25 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/45" />

      {/* Copy */}
      <div className="pointer-events-none relative z-20 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-6 pt-32 lg:px-8">
        <div className="max-w-2xl">
          <span className="eyebrow eyebrow-light animate-fade-up">Duplex walkthrough · Sample home</span>
          <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.05] text-white drop-shadow-[0_4px_30px_rgba(5,7,61,0.6)] sm:text-6xl lg:text-7xl">
            <span className="animate-fade-up block [--d:150ms]">Step inside your</span>
            <span className="text-accent-gradient animate-fade-up block [--d:300ms]">future home.</span>
          </h1>
          <p className="animate-fade-up mt-6 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg [--d:450ms]">
            Walk through a modern duplex, room by room: from the front door and the double-height living room up to
            the master suite.
          </p>
          <div className="animate-fade-up pointer-events-auto mt-9 flex flex-wrap items-center gap-4 [--d:600ms]">
            <Magnetic>
              <Link
                href="/contact"
                className="btn-shine group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-semibold text-white shadow-[0_18px_40px_-15px_rgba(252,106,0,0.9)] transition hover:bg-accent-dark sm:px-8"
              >
                Book a site visit
                <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 rounded-full border border-white/30 px-6 py-4 font-semibold text-white backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-navy"
            >
              Explore projects
            </Link>
          </div>
        </div>
      </div>

      {/* Scene caption */}
      <div className="pointer-events-none relative z-20 mx-auto w-full max-w-7xl px-5 pb-5 lg:px-8">
        <div
          key={scene.id}
          aria-live="polite"
          className="animate-swap inline-flex max-w-md items-start gap-4 rounded-2xl border border-white/15 bg-ink/50 p-4 pr-6 backdrop-blur-md"
        >
          <span className="font-display text-3xl font-extrabold leading-none text-accent">{pad(index + 1)}</span>
          <span>
            <span className="flex flex-wrap items-center gap-2">
              <span className="font-display text-lg font-bold text-white">{scene.name}</span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-white/70">
                {scene.floor}
              </span>
            </span>
            <span className="mt-0.5 block text-sm leading-snug text-white/65">{scene.text}</span>
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="relative z-20 border-t border-white/10 bg-ink/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-5 px-5 py-4 lg:gap-6 lg:px-8">
          <p className="hidden shrink-0 text-[0.65rem] font-semibold uppercase leading-tight tracking-[0.2em] text-white/45 sm:block">
            Sample
            <br />
            duplex tour
          </p>
          <div className="hidden flex-1 grid-cols-9 gap-3 lg:grid" role="tablist" aria-label="Rooms">
            {scenes.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                onClick={() => goTo(i)}
                className="group min-w-0 text-left"
              >
                <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/15">{progress(i)}</span>
                <span
                  className={`mt-3 flex items-center gap-1.5 text-xs font-semibold transition-colors duration-500 ${
                    i === index ? "text-white" : "text-white/45 group-hover:text-white/80"
                  }`}
                >
                  <span className={`font-display ${i === index ? "text-accent" : ""}`}>{pad(i + 1)}</span>
                  <span className="truncate">{s.name}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="flex min-w-0 flex-1 gap-1.5 lg:hidden">
            {scenes.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Scene ${i + 1}: ${s.name}`}
                onClick={() => goTo(i)}
                className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/20"
              >
                {progress(i)}
              </button>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {autoplay && (
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? "Resume the tour" : "Pause the tour"}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition hover:border-accent hover:bg-accent"
              >
                {userPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous room"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition hover:border-accent hover:bg-accent"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next room"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition hover:border-accent hover:bg-accent"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
