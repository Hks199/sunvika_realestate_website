"use client";

import { Factory, House } from "lucide-react";
import type { Segment } from "@/lib/solar";

const options: { id: Segment; label: string; Icon: typeof House }[] = [
  { id: "residential", label: "Residential", Icon: House },
  { id: "commercial", label: "Commercial", Icon: Factory },
];

/** Two-option switch with a sliding pill. */
export function SegmentToggle({
  value,
  onChange,
  light = false,
}: {
  value: Segment;
  onChange: (s: Segment) => void;
  light?: boolean;
}) {
  return (
    <div
      role="tablist"
      aria-label="System type"
      className={`relative inline-grid grid-cols-2 rounded-full p-1.5 ${
        light ? "border border-white/15 bg-white/10 backdrop-blur" : "border border-navy/10 bg-white shadow-sm"
      }`}
    >
      <span
        aria-hidden
        className={`absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full bg-accent shadow-[0_10px_25px_-10px_rgba(252,106,0,0.9)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          value === "commercial" ? "translate-x-full" : ""
        }`}
      />
      {options.map(({ id, label, Icon }) => {
        const active = value === id;
        return (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(id)}
            className={`relative z-10 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors duration-500 sm:px-7 ${
              active ? "text-white" : light ? "text-white/70 hover:text-white" : "text-navy/70 hover:text-navy"
            }`}
          >
            <Icon className={`h-4 w-4 transition-transform duration-500 ${active ? "scale-110" : ""}`} />
            {label}
          </button>
        );
      })}
    </div>
  );
}
