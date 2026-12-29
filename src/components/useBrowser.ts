"use client";

import { useSyncExternalStore } from "react";

const MOTION = "(prefers-reduced-motion: reduce)";

/** True when the visitor asked their device to reduce motion. */
export function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(MOTION);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(MOTION).matches,
    () => false,
  );
}

/** True while the browser tab is visible. */
export function usePageVisible() {
  return useSyncExternalStore(
    (cb) => {
      document.addEventListener("visibilitychange", cb);
      return () => document.removeEventListener("visibilitychange", cb);
    },
    () => document.visibilityState === "visible",
    () => true,
  );
}

/** True when the page is still behind the intro preloader (first full load only). */
export const hasIntro = () =>
  getComputedStyle(document.documentElement).getPropertyValue("--intro").trim() !== "";
