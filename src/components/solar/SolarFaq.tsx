"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { solarFaqs } from "@/lib/solar";

export function SolarFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-navy/10 rounded-3xl border border-navy/10 bg-white">
      {solarFaqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="px-6 md:px-8">
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-bold text-navy md:text-xl"
              >
                <span className="transition-colors group-hover:text-accent-dark">{f.q}</span>
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition duration-500 ${
                    isOpen ? "rotate-[135deg] bg-accent text-white" : "bg-accent/10 text-accent group-hover:bg-accent/20"
                  }`}
                >
                  <Plus className="h-5 w-5" />
                </span>
              </button>
            </h3>
            <div
              id={`faq-${i}`}
              role="region"
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <p className="overflow-hidden pr-14 leading-relaxed text-stone">
                <span className="block pb-6">{f.a}</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
