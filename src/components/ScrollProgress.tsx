"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

const R = 22;
const C = 2 * Math.PI * R;

/** Top reading-progress bar plus a back-to-top button with a progress ring. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      if (ring.current) ring.current.style.strokeDashoffset = `${C * (1 - p)}`;
      setShow(window.scrollY > 600);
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
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]">
        <div
          ref={bar}
          className="h-full origin-left bg-gradient-to-r from-accent via-accent-light to-navy"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`float-top fixed bottom-[10.5rem] right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-white text-navy shadow-[0_15px_35px_-12px_rgba(1,1,124,0.45)] transition-all duration-500 hover:-translate-y-1 hover:bg-navy hover:text-white ${
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 56 56" aria-hidden>
          <circle cx="28" cy="28" r={R} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="2" />
          <circle
            ref={ring}
            cx="28"
            cy="28"
            r={R}
            fill="none"
            stroke="#FC6A00"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C}
          />
        </svg>
        <ArrowUp className="relative h-5 w-5" />
      </button>
    </>
  );
}
