"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertTriangle, ChevronDown, ClipboardList, Home, Layers, ListChecks, Phone, Ruler, ScrollText } from "lucide-react";
import { AnimatedNumber } from "@/components/solar/AnimatedNumber";
import { useSite } from "@/components/SiteProvider";
import { applies, inr, inrShort, priceOf, type Choices, type EstimatorOverview, type EstimatorPackage } from "@/lib/estimator";
import { AreaInput } from "./AreaInput";
import { CompareModal } from "./CompareModal";
import { MaterialList } from "./MaterialList";
import { PackagePicker } from "./PackagePicker";
import { QuoteForm } from "./QuoteForm";
import { ScopeList } from "./ScopeList";
import { Summary } from "./Summary";

const STEPS = [
  { id: "step-package", label: "Package", icon: Home },
  { id: "step-area", label: "Area", icon: Ruler },
  { id: "step-materials", label: "Materials", icon: Layers },
  { id: "step-included", label: "Included", icon: ListChecks },
  { id: "step-estimate", label: "Estimate", icon: ClipboardList },
] as const;

/**
 * The estimator, following the five screens of the estimator brief:
 * choose package → enter area → customise materials → what is included → result.
 * Rule from the brief: changing the package resets every choice to option 1.
 */
export function Estimator({ data }: { data: EstimatorOverview }) {
  const site = useSite();
  const params = useSearchParams();

  // Deep links: /estimator?package=GF-S&area=1800
  const initial = useMemo(() => {
    const wanted = params.get("package")?.toUpperCase();
    const pkg = data.packages.find((p) => p.packageId === wanted) ?? data.packages[0]!;
    const a = Number(params.get("area"));
    return { pkg, area: Number.isFinite(a) && a > 0 && a <= 1_000_000 ? String(a) : "1500" };
  }, [data.packages, params]);

  const [packageId, setPackageId] = useState(initial.pkg.packageId);
  const [categoryKey, setCategoryKey] = useState(initial.pkg.categoryKey);
  const [areaText, setAreaText] = useState(initial.area);
  const [choices, setChoices] = useState<Choices>({});
  const [cache, setCache] = useState<Record<string, EstimatorPackage>>({});
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const [notice, setNotice] = useState("");
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const inflight = useRef(new Map<string, Promise<EstimatorPackage | null>>());

  /** Loads a package once; concurrent callers share the same request. */
  const load = useCallback((id: string) => {
    const existing = inflight.current.get(id);
    if (existing) return existing;
    const p = fetch(`/api/estimator/${encodeURIComponent(id)}`)
      .then(async (res) => (res.ok ? ((await res.json()) as { data: EstimatorPackage }).data : null))
      .catch(() => null)
      .then((pkg) => {
        if (pkg) setCache((c) => ({ ...c, [id]: pkg }));
        else {
          inflight.current.delete(id); // allow a retry
          setFailed((f) => ({ ...f, [id]: true }));
        }
        return pkg;
      });
    inflight.current.set(id, p);
    return p;
  }, []);

  useEffect(() => {
    void load(packageId);
  }, [packageId, load]);

  const pkg = cache[packageId] ?? null;
  const area = Number(areaText);
  const areaOk = areaText.trim() !== "" && Number.isFinite(area) && area > 0 && area <= 1_000_000;
  const priced = pkg ? priceOf(pkg, areaOk ? area : 0, choices) : null;
  const summary = data.packages.find((p) => p.packageId === packageId)!;
  const label = summary.categoryLabel;

  const choosePackage = (id: string) => {
    if (id === packageId) return;
    const hadUpgrades = Object.keys(choices).length > 0;
    setPackageId(id);
    setChoices({});
    setFailed((f) => ({ ...f, [id]: false }));
    setNotice(hadUpgrades ? "Material choices were reset: each package has its own options and rates." : "");
  };
  const chooseCategory = (key: string) => {
    setCategoryKey(key);
    const cat = data.categories.find((c) => c.key === key);
    const current = data.packages.find((p) => p.packageId === packageId);
    // Keep the same tier when switching category (Basic → Basic).
    const next = data.packages.find((p) => p.categoryKey === key && p.tier === current?.tier) ?? data.packages.find((p) => p.packageId === cat?.packages[0]);
    if (next) choosePackage(next.packageId);
  };
  const choose = (materialId: string, optionNo: number) =>
    setChoices((c) => {
      const m = pkg?.materials.find((x) => x.materialId === materialId);
      const next = { ...c };
      if (m && optionNo === m.options[0]?.optionNo) delete next[materialId];
      else next[materialId] = optionNo;
      return next;
    });

  const categoryPackages = data.packages.filter((p) => p.categoryKey === categoryKey);
  const extras = data.extraCharges.filter((e) => applies(e.appliesTo, label));
  const terms = data.termGroups.filter((g) => applies(g.appliesTo, label));

  return (
    <div className="relative">
      <StepBar />

      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:px-8">
        <div className="min-w-0 space-y-16">
          <Step id="step-package" n={1} title="Choose your package" text="Pick the type of work, then the level that fits your plans and budget.">
            <PackagePicker
              data={data}
              categoryKey={categoryKey}
              packageId={packageId}
              onCategory={chooseCategory}
              onPackage={choosePackage}
              onPrefetch={(id) => void load(id)}
            />
          </Step>

          <Step id="step-area" n={2} title="Enter the built-up area" text="Rates are per sq ft of built-up area, so the total scales with it.">
            <AreaInput value={areaText} onChange={setAreaText} />
          </Step>

          <Step
            id="step-materials"
            n={3}
            title="Customise materials"
            text="Everything starts on the included option. Upgrade any material and watch the estimate update."
          >
            {notice && (
              <p key={notice} className="animate-rise mb-5 flex items-center gap-2 rounded-2xl bg-sky-50 px-4 py-3 text-sm text-sky-900 ring-1 ring-sky-200">
                <AlertTriangle className="h-4 w-4 shrink-0" /> {notice}
              </p>
            )}
            {pkg ? (
              <MaterialList key={pkg.packageId} pkg={pkg} area={areaOk ? area : 0} choices={choices} onChoose={choose} onReset={() => setChoices({})} />
            ) : failed[packageId] ? (
              <LoadError onRetry={() => {
                setFailed((f) => ({ ...f, [packageId]: false }));
                void load(packageId);
              }} phoneHref={site.phoneHref} />
            ) : (
              <Skeleton rows={5} />
            )}
          </Step>

          <Step id="step-included" n={4} title="What is included" text="The full scope for this package. Items tied to a material show the option you picked.">
            {pkg ? <ScopeList key={pkg.packageId} pkg={pkg} choices={choices} onCompare={() => setCompareOpen(true)} /> : <Skeleton rows={4} />}
          </Step>
        </div>

        <aside id="step-estimate" className="scroll-mt-28 lg:row-span-1">
          <div className="lg:sticky lg:top-28">
            <p className="mb-4 flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-stone lg:hidden">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-white">5</span> Your estimate
            </p>
            <Summary
              pkg={pkg}
              area={areaOk ? area : 0}
              lines={priced?.lines ?? []}
              upgrades={priced?.upgrades ?? 0}
              finalRate={priced?.finalRate ?? summary.rate}
              total={priced?.total ?? 0}
              disclaimer={data.disclaimer}
              phoneHref={site.phoneHref}
              onQuote={() => setQuoteOpen(true)}
            />
          </div>
        </aside>
      </div>

      {/* Extra charges and terms for this category */}
      {(extras.length > 0 || terms.length > 0) && (
        <section className="border-t border-navy/5 bg-white py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2 lg:px-8">
            {extras.length > 0 && <ExtraCharges items={extras} label={label} />}
            {terms.length > 0 && <Terms groups={terms} validity={data.quoteValidityDays} />}
          </div>
        </section>
      )}

      {/* Mobile: the total stays in view */}
      <div className="estimator-mobile-bar no-print fixed inset-x-3 bottom-[5.25rem] z-40 lg:hidden">
        <a
          href="#step-estimate"
          className="flex items-center justify-between gap-3 rounded-2xl bg-ink/95 px-5 py-3 text-white shadow-2xl ring-1 ring-white/10 backdrop-blur"
        >
          <span className="min-w-0">
            <span className="block truncate text-xs text-white/60">{summary.name} · {priced ? `${inr(priced.finalRate)}/sq ft` : "loading…"}</span>
            <span className="font-display text-xl font-extrabold">
              {priced && areaOk ? <AnimatedNumber value={priced.total} format={inrShort} duration={500} /> : "₹ -"}
            </span>
          </span>
          <span className="shrink-0 rounded-full bg-accent px-4 py-2 text-sm font-semibold">View estimate</span>
        </a>
      </div>

      <QuoteForm
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        pkg={pkg}
        area={areaOk ? area : 0}
        choices={choices}
        finalRate={priced?.finalRate ?? 0}
        total={priced?.total ?? 0}
      />
      <CompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        packages={categoryPackages}
        load={load}
        currentId={packageId}
        onPick={choosePackage}
      />
    </div>
  );
}

function Step({ id, n, title, text, children }: { id: string; n: number; title: string; text: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-32" aria-labelledby={`${id}-title`}>
      <div className="mb-6 flex items-start gap-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-light font-display text-lg font-extrabold text-white shadow-[0_12px_30px_-10px_rgba(252,106,0,0.8)]">
          {n}
        </span>
        <div>
          <h2 id={`${id}-title`} className="font-display text-2xl font-bold text-navy md:text-3xl">
            {title}
          </h2>
          <p className="mt-1 text-stone">{text}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

/** Sticky step bar: highlights the step in view and jumps on click. */
function StepBar() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = STEPS.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(STEPS.findIndex((s) => s.id === visible.target.id));
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="no-print sticky top-0 z-30 border-b border-navy/5 bg-cream/85 backdrop-blur-xl">
      <nav aria-label="Estimator steps" className="scrollbar-none mx-auto flex max-w-7xl overflow-x-auto px-3 lg:px-8">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          const on = i === active;
          const done = i < active;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={on ? "step" : undefined}
              className={`relative flex shrink-0 items-center gap-2 px-3 py-4 text-sm font-semibold transition-colors duration-300 md:px-5 ${
                on ? "text-navy" : done ? "text-navy/70" : "text-stone hover:text-navy"
              }`}
            >
              <span
                className={`grid h-7 w-7 place-items-center rounded-full text-xs transition duration-500 ${
                  on ? "scale-110 bg-accent text-white shadow-lg" : done ? "bg-navy text-white" : "bg-white text-stone ring-1 ring-navy/10"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span className={on ? "" : "hidden sm:inline"}>{s.label}</span>
              <span
                className={`absolute inset-x-3 bottom-0 h-0.5 origin-left rounded-full bg-accent transition-transform duration-500 md:inset-x-5 ${on ? "scale-x-100" : "scale-x-0"}`}
              />
            </a>
          );
        })}
      </nav>
    </div>
  );
}

function Skeleton({ rows }: { rows: number }) {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Loading">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="skeleton h-20 rounded-3xl" />
      ))}
    </div>
  );
}

function LoadError({ onRetry, phoneHref }: { onRetry: () => void; phoneHref: string }) {
  return (
    <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-navy/5">
      <AlertTriangle className="mx-auto h-8 w-8 text-amber-500" />
      <p className="mt-3 font-semibold text-navy">This package could not be loaded.</p>
      <div className="mt-5 flex justify-center gap-3">
        <button type="button" onClick={onRetry} className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white">
          Try again
        </button>
        <a href={phoneHref} className="inline-flex items-center gap-2 rounded-full border border-navy/15 px-5 py-2.5 text-sm font-semibold text-navy">
          <Phone className="h-4 w-4" /> Call us
        </a>
      </div>
    </div>
  );
}

function ExtraCharges({ items, label }: { items: EstimatorOverview["extraCharges"]; label: string }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-navy">Extra charges</h2>
      <p className="mt-1 text-sm text-stone">Work outside the {label} package rate. Not included in the estimate above; charged only if needed.</p>
      <div className="mt-6 overflow-hidden rounded-3xl ring-1 ring-navy/10">
        <table className="w-full text-sm">
          <thead className="bg-navy text-left text-white">
            <tr>
              <th className="px-4 py-3 font-semibold">Work</th>
              <th className="px-4 py-3 text-right font-semibold">Rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy/5">
            {items.map((e) => (
              <tr key={e.work} className="transition hover:bg-cream">
                <td className="px-4 py-3">
                  <span className="block font-semibold text-ink">{e.work}</span>
                  {e.detail && <span className="text-xs text-stone">{e.detail}</span>}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-navy">
                  {typeof e.rate === "number" ? `${inr(e.rate)}${e.unit ? ` / ${e.unit}` : ""}` : (e.rateText ?? "On quote")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Terms({ groups, validity }: { groups: EstimatorOverview["termGroups"]; validity: number }) {
  const [open, setOpen] = useState(false);
  const items = groups.flatMap((g) => g.items);
  const shown = open ? items : items.slice(0, 8);
  return (
    <div>
      <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-navy">
        <ScrollText className="h-6 w-6 text-accent" /> Terms and conditions
      </h2>
      <p className="mt-1 text-sm text-stone">Quotations are valid for {validity} days. The full terms are part of your quotation.</p>
      <dl className="mt-6 divide-y divide-navy/5 rounded-3xl bg-cream px-5 ring-1 ring-navy/5">
        {shown.map((t, i) => (
          <div key={`${t.title}-${i}`} className="grid gap-1 py-3 text-sm sm:grid-cols-[0.8fr_1.2fr] sm:gap-4">
            <dt className="font-semibold text-navy">{t.title}</dt>
            <dd className="text-ink/80">{t.text}</dd>
          </div>
        ))}
      </dl>
      {items.length > 8 && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
        >
          {open ? "Show fewer" : `Show all ${items.length} terms`}
          <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
        </button>
      )}
    </div>
  );
}
