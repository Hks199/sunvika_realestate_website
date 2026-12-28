"use client";

import { useEffect } from "react";

/**
 * The root <html> starts with `--intro` set to the preloader's length, which
 * delays the hero entrance animations on first load. After the intro, drop it
 * so animations on later pages start immediately.
 */
export function IntroClock() {
  useEffect(() => {
    const id = setTimeout(() => {
      document.documentElement.style.removeProperty("--intro");
      // Wait until every delayed hero animation has finished, so removing
      // the variable can't make a running animation jump.
    }, 4500);
    return () => clearTimeout(id);
  }, []);
  return null;
}
