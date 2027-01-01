"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, Loader2, MousePointer2, Pause, Play } from "lucide-react";
import { tourRooms } from "@/lib/tour";
import { Magnetic } from "./Motion";
import { hasIntro, usePageVisible, useReducedMotion } from "./useBrowser";

const DWELL = 9000; // ms in each room before the auto-tour walks on
const count = tourRooms.length;
const pad = (n: number) => String(n).padStart(2, "0");
const wrap = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const smooth = (a: number, b: number, t: number) => {
  const x = clamp((t - a) / (b - a), 0, 1);
  return x * x * (3 - 2 * x);
};

type Engine = { go: (to: number) => void; setActive: (on: boolean) => void };

/**
 * Immersive 360° villa tour. The camera drifts slowly, follows the mouse pointer,
 * can be dragged to look anywhere, and walks from room to room through the doorways,
 * either on its own (auto-tour) or when a hotspot / room tab is chosen.
 */
export function VillaTour() {
  const [index, setIndex] = useState(0);
  const [moving, setMoving] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [exploring, setExploring] = useState(false);
  const [hint, setHint] = useState(true);
  const [inView, setInView] = useState(true);
  const [started, setStarted] = useState(false);
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();

  const section = useRef<HTMLElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const hotLayer = useRef<HTMLDivElement>(null);
  const engine = useRef<Engine | null>(null);
  const reducedRef = useRef(reduced);

  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  // Start the auto-tour once the intro preloader has lifted; hide the hint after a while.
  useEffect(() => {
    const a = setTimeout(() => setStarted(true), hasIntro() ? 1900 : 0);
    const b = setTimeout(() => setHint(false), 11000);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    engine.current?.setActive(inView && pageVisible);
  }, [inView, pageVisible, ready]);

  // ───────── WebGL engine ─────────
  useEffect(() => {
    let disposed = false;
    let teardown = () => {};

    (async () => {
      const THREE = await import("three");
      const host = mount.current;
      const root = section.current;
      if (disposed || !host || !root) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
      } catch {
        setFailed(true);
        return;
      }
      const small = window.innerWidth < 900;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.className = "tour-canvas";
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(75, 1, 1, 1100);
      const geo = new THREE.SphereGeometry(500, 72, 48);
      geo.scale(-1, 1, 1);
      const mat = () => new THREE.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false });
      const meshA = new THREE.Mesh(geo, mat());
      const meshB = new THREE.Mesh(geo, mat());
      meshB.renderOrder = 1;
      meshB.visible = false;
      scene.add(meshA, meshB);

      // Textures: phones get 2048 px, desktops start at 2048 then upgrade to 4096.
      const loader = new THREE.TextureLoader();
      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      const pending = new Map<string, Promise<InstanceType<typeof THREE.Texture>>>();
      const loaded = new Map<string, InstanceType<typeof THREE.Texture>>();
      const load = (i: number, q: "sm" | "lg") => {
        const key = `${i}|${q}`;
        let p = pending.get(key);
        if (!p) {
          p = loader.loadAsync(`/tour/${tourRooms[i].id}${q === "sm" ? "-sm" : ""}.jpg`).then((t) => {
            t.colorSpace = THREE.SRGBColorSpace;
            t.anisotropy = maxAniso;
            loaded.set(key, t);
            return t;
          });
          pending.set(key, p);
        }
        return p;
      };
      const prune = () => {
        const keep = new Set([meshA.material.map, meshB.material.map]);
        const next = (cur + 1) % count;
        for (const [key, t] of loaded) {
          const [i] = key.split("|").map(Number);
          if (keep.has(t) || i === next) continue;
          t.dispose();
          loaded.delete(key);
          pending.delete(key);
        }
      };

      // View state, in world degrees. World yaw = panorama yaw + room offset.
      let cur = 0;
      let offset = 0;
      let baseLon = tourRooms[0].startYaw;
      let baseLat = 0;
      let fov = 75;
      let mx = 0,
        my = 0,
        smx = 0,
        smy = 0,
        mouseWeight = 1;
      let dragging = false,
        lastX = 0,
        lastY = 0;
      let active = true;
      let w = 1,
        h = 1;
      type Walk = {
        to: number;
        phase: "turn" | "wait" | "walk";
        t0: number;
        fromLon: number;
        fromLat: number;
        dLon: number;
        turnMs: number;
        tex?: InstanceType<typeof THREE.Texture>;
        offsetB?: number;
        announced?: boolean;
      };
      let walk: Walk | null = null;
      let exploreTimer = 0;

      const dir = (yaw: number, pitch: number, r = 500) => {
        const y = THREE.MathUtils.degToRad(yaw);
        const p = THREE.MathUtils.degToRad(pitch);
        return new THREE.Vector3(r * Math.cos(p) * Math.cos(y), r * Math.sin(p), r * Math.cos(p) * Math.sin(y));
      };
      const setOffset = (mesh: typeof meshA, o: number) => {
        mesh.rotation.y = -THREE.MathUtils.degToRad(o);
      };

      // First room: small texture fast, then sharpen.
      load(0, "sm")
        .then((t) => {
          if (disposed) return;
          meshA.material.map = t;
          meshA.material.needsUpdate = true;
          setReady(true);
          if (!small)
            load(0, "lg").then((lg) => {
              if (!disposed && cur === 0 && !walk) {
                meshA.material.map = lg;
                meshA.material.needsUpdate = true;
              }
            });
          load(1, "sm");
        })
        .catch(() => setFailed(true));

      const go = (to: number) => {
        if (walk || to === cur || !meshA.material.map) return;
        const exit = tourRooms[cur].exits.find((e) => e.to === to);
        const reducedNow = reducedRef.current;
        const dLon = exit && !reducedNow ? wrap(exit.yaw + offset - baseLon) : 0;
        walk = {
          to,
          phase: "turn",
          t0: performance.now(),
          fromLon: baseLon,
          fromLat: baseLat,
          dLon,
          turnMs: reducedNow ? 0 : clamp(Math.abs(dLon) * 9, 450, 1300),
        };
        setMoving(true);
        load(to, "sm").then((t) => {
          if (walk && walk.to === to) walk.tex = t;
        });
      };

      const finishWalk = (wk: Walk) => {
        meshA.material.map = wk.tex!;
        meshA.material.needsUpdate = true;
        meshA.material.opacity = 1;
        offset = wk.offsetB!;
        setOffset(meshA, offset);
        meshB.visible = false;
        meshB.material.opacity = 0;
        cur = wk.to;
        walk = null;
        fov = 75;
        root.style.setProperty("--walk", "0");
        setMoving(false);
        const here = cur;
        if (!small)
          load(here, "lg").then((lg) => {
            if (!disposed && cur === here && !walk) {
              meshA.material.map = lg;
              meshA.material.needsUpdate = true;
              prune();
            }
          });
        load((here + 1) % count, "sm");
        prune();
      };

      const step = (now: number, dt: number) => {
        if (walk) {
          const wk = walk;
          if (wk.phase === "turn") {
            const t = wk.turnMs ? clamp((now - wk.t0) / wk.turnMs, 0, 1) : 1;
            const e = easeInOut(t);
            baseLon = wk.fromLon + wk.dLon * e;
            baseLat = wk.fromLat * (1 - e);
            mouseWeight = 1 - e;
            if (t >= 1) {
              wk.phase = "wait";
              wk.t0 = now;
            }
          }
          if (wk.phase === "wait" && wk.tex) {
            wk.phase = "walk";
            wk.t0 = now;
          }
          if (wk.phase === "walk") {
            const reducedNow = reducedRef.current;
            const D = reducedNow ? 600 : 2300;
            const p = clamp((now - wk.t0) / D, 0, 1);
            if (wk.offsetB === undefined) {
              // Align the next room so its starting view sits where we are looking.
              wk.offsetB = baseLon - tourRooms[wk.to].startYaw;
              meshB.material.map = wk.tex!;
              meshB.material.needsUpdate = true;
              meshB.material.opacity = 0;
              setOffset(meshB, wk.offsetB);
              meshB.visible = true;
            }
            if (reducedNow) {
              meshB.material.opacity = p;
            } else {
              // Walk forward (narrowing view), cross into the next room, then let it open up.
              fov =
                p < 0.45 ? 75 - 33 * easeInOut(p / 0.45) : p < 0.6 ? 42 : 42 + 33 * easeOut((p - 0.6) / 0.4);
              meshB.material.opacity = smooth(0.36, 0.6, p);
              const walkFx = Math.sin(Math.PI * clamp((p - 0.2) / 0.6, 0, 1));
              root.style.setProperty("--walk", walkFx.toFixed(3));
            }
            if (!wk.announced && p >= 0.5) {
              wk.announced = true;
              setIndex(wk.to);
            }
            if (p >= 1) {
              if (!wk.announced) setIndex(wk.to);
              finishWalk(wk);
            }
          }
        } else {
          mouseWeight = Math.min(1, mouseWeight + dt * 1.5);
          if (!dragging && !reducedRef.current) baseLon += 2.6 * dt; // slow cinematic drift
        }
        const k = Math.min(1, dt * 3.5);
        smx += (mx - smx) * k;
        smy += (my - smy) * k;
        const lon = baseLon + smx * 32 * mouseWeight;
        const lat = clamp(baseLat - smy * 16 * mouseWeight, -75, 75);
        camera.fov = fov;
        camera.updateProjectionMatrix();
        camera.lookAt(dir(lon, lat));
      };

      const placeHotspots = () => {
        const nodes = hotLayer.current?.querySelectorAll<HTMLElement>("[data-yaw]");
        if (!nodes) return;
        nodes.forEach((n) => {
          const v = dir(Number(n.dataset.yaw) + offset, Number(n.dataset.pitch), 400).project(camera);
          const x = ((v.x + 1) / 2) * w;
          const y = ((1 - v.y) / 2) * h;
          // Keep doorways off the headline block on wide screens.
          const overCopy = w >= 1024 && x < w * 0.52 && y > h * 0.18 && y < h * 0.72;
          const show = !walk && !overCopy && v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1;
          n.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
          n.style.opacity = show ? "1" : "0";
          n.style.pointerEvents = show ? "auto" : "none";
        });
      };

      let raf = 0;
      let last = performance.now();
      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!active || !meshA.material.map) return;
        step(now, dt);
        renderer.render(scene, camera);
        placeHotspots();
      };
      raf = requestAnimationFrame(frame);

      const resize = () => {
        w = host.clientWidth || 1;
        h = host.clientHeight || 1;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      // ── Pointer: look with the mouse, drag to explore ──
      const isUi = (t: EventTarget | null) => t instanceof Element && !!t.closest("a,button,[data-ui]");
      const onMove = (e: PointerEvent) => {
        const r = root.getBoundingClientRect();
        if (e.pointerType === "mouse") {
          mx = clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
          my = clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1);
        }
        if (dragging) {
          baseLon -= (e.clientX - lastX) * 0.14;
          baseLat = clamp(baseLat + (e.clientY - lastY) * 0.1, -60, 60);
          lastX = e.clientX;
          lastY = e.clientY;
        }
      };
      const onDown = (e: PointerEvent) => {
        if (isUi(e.target) || walk) return;
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        host.setPointerCapture(e.pointerId);
        host.classList.add("is-dragging");
        clearTimeout(exploreTimer);
        setExploring(true);
        setHint(false);
      };
      const onUp = () => {
        if (!dragging) return;
        dragging = false;
        host.classList.remove("is-dragging");
        clearTimeout(exploreTimer);
        exploreTimer = window.setTimeout(() => setExploring(false), 6000); // resume the auto-tour
      };
      const onLeave = (e: PointerEvent) => {
        if (e.pointerType === "mouse") mx = my = 0;
      };
      root.addEventListener("pointermove", onMove);
      root.addEventListener("pointerleave", onLeave);
      host.addEventListener("pointerdown", onDown);
      host.addEventListener("pointerup", onUp);
      host.addEventListener("pointercancel", onUp);

      engine.current = {
        go,
        setActive: (on) => {
          active = on;
          last = performance.now();
        },
      };

      teardown = () => {
        cancelAnimationFrame(raf);
        clearTimeout(exploreTimer);
        ro.disconnect();
        root.removeEventListener("pointermove", onMove);
        root.removeEventListener("pointerleave", onLeave);
        host.removeEventListener("pointerdown", onDown);
        host.removeEventListener("pointerup", onUp);
        host.removeEventListener("pointercancel", onUp);
        loaded.forEach((t) => t.dispose());
        geo.dispose();
        meshA.material.dispose();
        meshB.material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
        engine.current = null;
      };
    })();

    return () => {
      disposed = true;
      teardown();
    };
  }, []);

  const goTo = (i: number) => engine.current?.go(((i % count) + count) % count);
  const room = tourRooms[index];
  const autoplay = started && ready && !reduced && !failed;
  const running = autoplay && !moving && !userPaused && !exploring && inView && pageVisible;

  const progress = (i: number) =>
    i === index && autoplay && !moving ? (
      <span
        key={`p-${index}`}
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

  return (
    <section
      ref={section}
      aria-roledescription="carousel"
      aria-label="360° duplex tour"
      className="tour relative flex h-[100svh] min-h-[620px] select-none flex-col overflow-hidden bg-ink"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") goTo(index + 1);
        if (e.key === "ArrowLeft") goTo(index - 1);
      }}
    >
      {/* 3D canvas */}
      <div ref={mount} className="tour-stage absolute inset-0 touch-pan-y" aria-hidden />

      {/* Before WebGL is ready (or if it isn't available): a panning still */}
      {(!ready || failed) && (
        <div
          className="tour-fallback absolute inset-0"
          style={{ backgroundImage: `url(/tour/${tourRooms[failed ? index : 0].id}-sm.jpg)` }}
        >
          {!failed && (
            <span className="absolute inset-0 grid place-items-center bg-ink/40">
              <span className="flex items-center gap-3 rounded-full bg-ink/70 px-5 py-3 text-sm font-semibold text-white backdrop-blur">
                <Loader2 className="h-4 w-4 animate-spin text-accent" /> Loading 360° tour…
              </span>
            </span>
          )}
        </div>
      )}

      <div className="tour-vignette pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/15 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/40" />

      {/* Doorway hotspots, positioned in 3D every frame */}
      <div ref={hotLayer} className="pointer-events-none absolute inset-0 z-10">
        {!moving &&
          room.exits.map((ex) => (
            <button
              key={`${room.id}-${ex.to}`}
              type="button"
              data-yaw={ex.yaw}
              data-pitch={ex.pitch}
              onClick={() => goTo(ex.to)}
              className="tour-hotspot group absolute left-0 top-0 opacity-0"
              aria-label={`Walk to ${ex.label}`}
            >
              <span className="relative grid h-14 w-14 place-items-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent/40 [animation-duration:2.2s]" />
                <span className="absolute inset-1 rounded-full border-2 border-white/80 bg-accent/80 backdrop-blur transition duration-300 group-hover:scale-110 group-hover:bg-accent" />
                <ArrowRight className="relative h-5 w-5 -rotate-45 text-white" />
              </span>
              <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur transition group-hover:bg-accent">
                {ex.label}
              </span>
            </button>
          ))}
      </div>

      {/* Copy */}
      <div className="pointer-events-none relative z-20 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-6 pt-32 lg:px-8">
        <div className="max-w-2xl">
          <span className="eyebrow eyebrow-light animate-fade-up">360° duplex tour · Sample home</span>
          <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.05] text-white drop-shadow-[0_4px_30px_rgba(5,7,61,0.6)] sm:text-6xl lg:text-7xl">
            <span className="animate-fade-up block [--d:150ms]">Step inside your</span>
            <span className="text-accent-gradient animate-fade-up block [--d:300ms]">future home.</span>
          </h1>
          <p className="animate-fade-up mt-6 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg [--d:450ms]">
            Move your mouse to look around, drag to explore, or sit back while we walk you through every room.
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

      {/* Interaction hint */}
      <div
        className={`pointer-events-none absolute left-1/2 top-[58%] z-20 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-white/20 bg-ink/60 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition duration-700 md:flex ${
          hint && ready && !moving ? "opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <MousePointer2 className="tour-hint-icon h-4 w-4 text-accent" />
        Move your mouse to look around · Drag to explore
      </div>

      {/* Room caption */}
      <div className="pointer-events-none relative z-20 mx-auto w-full max-w-7xl px-5 pb-5 lg:px-8">
        <div key={room.id} className="animate-swap inline-flex max-w-md items-start gap-4 rounded-2xl border border-white/15 bg-ink/50 p-4 pr-6 backdrop-blur-md">
          <span className="font-display text-3xl font-extrabold leading-none text-accent">{pad(index + 1)}</span>
          <span>
            <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-accent">{room.floor}</span>
            <span className="block font-display text-lg font-bold text-white">{room.name}</span>
            <span className="mt-0.5 block text-sm leading-snug text-white/65">{room.text}</span>
          </span>
        </div>
      </div>

      {/* Controls */}
      <div data-ui className="relative z-20 border-t border-white/10 bg-ink/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-5 px-5 py-4 lg:gap-8 lg:px-8">
          <p className="hidden shrink-0 text-[0.65rem] font-semibold uppercase leading-tight tracking-[0.2em] text-white/45 sm:block">
            Sample
            <br />
            360° tour
          </p>
          <div className="hidden min-w-0 flex-1 grid-cols-9 gap-3 lg:grid" role="tablist" aria-label="Rooms">
            {tourRooms.map((r, i) => (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                onClick={() => goTo(i)}
                className="group text-left"
              >
                <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/15">{progress(i)}</span>
                <span
                  className={`mt-3 flex min-w-0 items-center gap-1.5 text-xs font-semibold transition-colors duration-500 ${
                    i === index ? "text-white" : "text-white/45 group-hover:text-white/80"
                  }`}
                >
                  <span className={`font-display text-xs ${i === index ? "text-accent" : ""}`}>{pad(i + 1)}</span>
                  <span className="truncate" title={r.name}>{r.name}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="flex min-w-0 flex-1 gap-1.5 lg:hidden">
            {tourRooms.map((r, i) => (
              <button
                key={r.id}
                type="button"
                aria-label={`Room ${i + 1}: ${r.name}`}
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
                aria-label={userPaused ? "Resume auto tour" : "Pause auto tour"}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white/80 transition hover:border-white hover:text-white"
              >
                {userPaused ? <Play className="h-4 w-4 fill-current" /> : <Pause className="h-4 w-4 fill-current" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous room"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition hover:border-accent hover:bg-accent"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next room"
              className="grid h-11 w-11 place-items-center rounded-full bg-white text-navy transition hover:bg-accent hover:text-white"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() =>
                document.fullscreenElement ? document.exitFullscreen() : section.current?.requestFullscreen?.()
              }
              aria-label="Full screen"
              className="hidden h-11 w-11 place-items-center rounded-full border border-white/20 text-white/80 transition hover:border-white hover:text-white sm:grid"
            >
              <Expand className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
