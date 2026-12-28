"use client";

import { useSyncExternalStore } from "react";
import type { Segment } from "@/lib/solar";

/* The active segment lives in the URL hash (#residential / #commercial),
   so links like /solar#commercial open the right tab and it can be shared. */

const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};
// Other anchors (#quote, #calculator) keep the last chosen segment.
let last: Segment = "residential";
const read = (): Segment => {
  const h = window.location.hash;
  if (h === "#commercial" || h === "#residential") last = h.slice(1) as Segment;
  return last;
};

export function useSegment() {
  const segment = useSyncExternalStore(subscribe, read, () => "residential" as Segment);
  const setSegment = (s: Segment) => {
    if (s === segment) return;
    window.history.replaceState(window.history.state, "", `#${s}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };
  return [segment, setSegment] as const;
}
