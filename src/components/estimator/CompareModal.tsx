"use client";

import { useEffect, useState } from "react";
import { inr, splitLines, type EstimatorPackage, type PackageSummary } from "@/lib/estimator";
import { Modal } from "./Modal";

/** Basic / Standard / Premium of one category side by side, from their scope lists. */
export function CompareModal({
  open,
  onClose,
  packages,
  load,
  currentId,
  onPick,
}: {
  open: boolean;
  onClose: () => void;
  packages: PackageSummary[];
  load: (id: string) => Promise<EstimatorPackage | null>;
  currentId: string;
  onPick: (id: string) => void;
}) {
  const [loaded, setLoaded] = useState<Record<string, EstimatorPackage>>({});
  const ids = packages.map((p) => p.packageId).join(",");

  useEffect(() => {
    if (!open) return;
    let alive = true;
    Promise.all(ids.split(",").map((id) => load(id))).then((list) => {
      if (!alive) return;
      setLoaded(Object.fromEntries(list.filter((p): p is EstimatorPackage => Boolean(p)).map((p) => [p.packageId, p])));
    });
    return () => {
      alive = false;
    };
  }, [open, ids, load]);

  const cols = packages.map((p) => loaded[p.packageId]).filter((p): p is EstimatorPackage => Boolean(p));
  const ready = cols.length === packages.length;

  // Rows: every (section, item) in first-seen order across the packages.
  const rows: { section: string; item: string; description?: string; note?: string }[] = [];
  const seen = new Set<string>();
  for (const p of cols) {
    for (const s of p.scope) {
      const k = `${s.section}|${s.item}`;
      if (seen.has(k)) continue;
      seen.add(k);
      rows.push({ section: s.section, item: s.item, description: s.description, note: s.note });
    }
  }
  const cell = (p: EstimatorPackage, section: string, item: string) => p.scope.find((s) => s.section === section && s.item === item);
  const label = packages[0]?.categoryLabel ?? "";

  return (
    <Modal open={open} onClose={onClose} wide title={`Compare ${label} packages`} subtitle="What each package includes, item by item.">
      {!ready ? (
        <div className="space-y-3 p-6">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="skeleton h-12 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-separate border-spacing-0 text-sm">
            <thead className="sticky top-0 z-10">
              <tr>
                <th className="w-[26%] border-b border-navy/10 bg-white p-4 text-left align-bottom font-display text-xs uppercase tracking-widest text-stone">
                  Item
                </th>
                {cols.map((p) => {
                  const current = p.packageId === currentId;
                  return (
                    <th key={p.packageId} className={`border-b border-navy/10 p-4 text-left align-top ${current ? "bg-accent/[0.06]" : "bg-white"}`}>
                      <span className="block text-xs font-bold uppercase tracking-wider text-accent">{p.tier}</span>
                      <span className="mt-1 block font-display text-lg font-bold text-navy">{inr(p.rate)}/sq ft</span>
                      {p.tagline && <span className="block text-xs font-normal text-stone">{p.tagline}</span>}
                      <button
                        type="button"
                        onClick={() => {
                          onPick(p.packageId);
                          onClose();
                        }}
                        disabled={current}
                        className="mt-3 rounded-full bg-navy px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-accent disabled:bg-accent disabled:opacity-100"
                      >
                        {current ? "Selected" : "Choose this"}
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const newSection = i === 0 || rows[i - 1]!.section !== r.section;
                const values = cols.map((p) => cell(p, r.section, r.item)?.includedText ?? "");
                const differs = new Set(values).size > 1;
                return (
                  <FragmentRow key={`${r.section}|${r.item}`} section={newSection ? r.section : undefined} span={cols.length + 1}>
                    <td className="border-b border-navy/5 p-4 align-top">
                      <p className="font-semibold text-navy">{r.item}</p>
                      {r.note && <p className="mt-1 text-xs text-amber-700">{r.note}</p>}
                    </td>
                    {cols.map((p, ci) => {
                      const lines = splitLines(values[ci]);
                      return (
                        <td
                          key={p.packageId}
                          className={`border-b border-navy/5 p-4 align-top ${p.packageId === currentId ? "bg-accent/[0.04]" : ""}`}
                        >
                          {lines.length ? (
                            lines.map((l, li) => (
                              <span key={li} className={li === 0 ? `block ${differs ? "font-semibold text-ink" : "text-ink/80"}` : "mt-0.5 block text-xs text-stone"}>
                                {l}
                              </span>
                            ))
                          ) : (
                            <span className="text-stone">-</span>
                          )}
                        </td>
                      );
                    })}
                  </FragmentRow>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Modal>
  );
}

function FragmentRow({ section, span, children }: { section?: string; span: number; children: React.ReactNode }) {
  return (
    <>
      {section && (
        <tr>
          <td colSpan={span} className="bg-sand px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.2em] text-navy">
            {section}
          </td>
        </tr>
      )}
      <tr className="transition hover:bg-cream/60">{children}</tr>
    </>
  );
}
