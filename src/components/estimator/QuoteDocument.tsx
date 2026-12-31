import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { getSite } from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import { groupBy, inr, inrShort, splitLines, type ExtraCharge, type ScopeItem, type TermGroup } from "@/lib/estimator";
import { QuoteActions } from "./QuoteActions";

interface SharedQuote {
  quoteNo: string;
  package: { packageId: string; name: string; category: string; categoryLabel: string; tier: string; tagline?: string };
  area: number;
  baseRate: number;
  upgradesPerSqft: number;
  finalRate: number;
  total: number;
  lines: { materialId: string; material: string; section: string; optionNo: number; option: string; specification?: string; extra: number }[];
  scope: ScopeItem[];
  extraCharges: ExtraCharge[];
  terms: TermGroup[];
  disclaimer: string;
  validUntil: string;
  createdAt: string;
  customer: { name: string; city?: string; phone: string };
}

async function fetchQuote(token: string): Promise<(SharedQuote & { expired: boolean }) | null | "error"> {
  const api = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
  if (!api || !/^[\w-]{20,40}$/.test(token)) return null;
  try {
    const res = await fetch(`${api}/api/v1/quotations/shared/${token}`, { cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (res.status === 404) return null;
    if (!res.ok) return "error";
    const q = ((await res.json()) as { data: SharedQuote }).data;
    return { ...q, expired: new Date(q.validUntil).getTime() < Date.now() };
  } catch {
    return "error";
  }
}

const date = (d: string) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(d));

/** 2160000 → "Twenty-One Lakh Sixty Thousand": amounts in words, Indian system. */
function inWords(n: number) {
  const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  const two = (x: number) => (x < 20 ? ones[x]! : `${tens[Math.floor(x / 10)]}${x % 10 ? `-${ones[x % 10]}` : ""}`);
  const three = (x: number) => [x >= 100 ? `${ones[Math.floor(x / 100)]} Hundred` : "", x % 100 ? two(x % 100) : ""].filter(Boolean).join(" ");
  let rest = Math.round(n);
  if (rest === 0) return "Zero";
  const parts: string[] = [];
  for (const [size, name] of [[1e7, "Crore"], [1e5, "Lakh"], [1e3, "Thousand"]] as const) {
    const q = Math.floor(rest / size);
    if (q) parts.push(`${q >= 100 ? three(q) : two(q)} ${name}`);
    rest %= size;
  }
  if (rest) parts.push(three(rest));
  return parts.join(" ");
}

export async function QuoteDocument({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const [q, { site }] = await Promise.all([fetchQuote(token), getSite()]);
  if (q === null) notFound();
  if (q === "error") {
    return (
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-10 text-center shadow-xl">
        <h1 className="font-display text-2xl font-bold text-navy">We could not open this quotation right now</h1>
        <p className="mt-3 text-stone">Please try again in a minute, or call us on {site.phone} and quote the reference from your message.</p>
      </div>
    );
  }

  const upgrades = q.lines.filter((l) => l.optionNo !== 1);
  const sections = groupBy(q.lines, (l) => l.section);
  const scope = groupBy(q.scope, (s) => s.section);
  const chosen = new Map(q.lines.map((l) => [l.materialId, l]));
  const { expired } = q;

  return (
    <div className="mx-auto max-w-4xl px-4">
      <QuoteActions quoteNo={q.quoteNo} total={inrShort(q.total)} packageName={q.package.name} shareUrl={`${SITE_URL}/estimator/quote/${token}`} />

      <article className="animate-fade-up overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_100px_-50px_rgba(1,1,124,0.6)] ring-1 ring-navy/5 print:rounded-none print:shadow-none print:ring-0">
        {/* Letterhead */}
        <header className="relative overflow-hidden bg-gradient-to-br from-ink via-navy to-ink-3 px-6 py-8 text-white md:px-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative flex flex-wrap items-start justify-between gap-6">
            <div>
              <div className="relative h-10 w-48">
                <Image src="/brand/logo-white.png" alt={site.fullName} fill sizes="192px" className="object-contain object-left" />
              </div>
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/70">
                {site.address}
                <br />
                {site.phone}
                {site.email ? ` · ${site.email}` : ""}
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-3xl font-extrabold tracking-[0.2em] text-accent-light">QUOTATION</p>
              <dl className="mt-3 space-y-1 text-sm">
                <div><dt className="inline text-white/60">No. </dt><dd className="inline font-semibold">{q.quoteNo}</dd></div>
                <div><dt className="inline text-white/60">Date </dt><dd className="inline font-semibold">{date(q.createdAt)}</dd></div>
                <div>
                  <dt className="inline text-white/60">Valid until </dt>
                  <dd className={`inline font-semibold ${expired ? "text-red-300" : ""}`}>{date(q.validUntil)}{expired ? " (expired)" : ""}</dd>
                </div>
              </dl>
            </div>
          </div>
        </header>

        <div className="space-y-10 px-6 py-8 md:px-10">
          {/* Customer + package */}
          <section className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-cream p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone">Prepared for</p>
              <p className="mt-2 font-display text-xl font-bold text-navy">{q.customer.name}</p>
              <p className="text-sm text-stone">{[q.customer.city, q.customer.phone].filter(Boolean).join(" · ")}</p>
            </div>
            <div className="rounded-2xl bg-cream p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone">Package</p>
              <p className="mt-2 font-display text-xl font-bold text-navy">{q.package.name}</p>
              <p className="text-sm text-stone">{[q.package.tagline, q.package.category].filter(Boolean).join(" · ")}</p>
            </div>
          </section>

          {/* Price */}
          <section className="print-avoid">
            <h2 className="font-display text-lg font-bold text-navy">Estimate</h2>
            <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-navy/10">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-navy/5">
                  <Row label="Built-up area" value={`${q.area.toLocaleString("en-IN", { maximumFractionDigits: 2 })} sq ft`} />
                  <Row label={`Package rate (${q.package.name})`} value={`${inr(q.baseRate)} / sq ft`} />
                  <Row label={`Upgrades (${upgrades.length})`} value={`+ ${inr(q.upgradesPerSqft)} / sq ft`} />
                  <Row label="Final rate" value={`${inr(q.finalRate)} / sq ft`} strong />
                </tbody>
              </table>
              <div className="flex flex-wrap items-end justify-between gap-3 bg-gradient-to-r from-navy to-ink-3 px-5 py-5 text-white">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/60">Estimated total</p>
                  <p className="mt-1 text-xs text-white/70">Rupees {inWords(q.total)} only</p>
                </div>
                <p className="font-display text-3xl font-extrabold">{inr(q.total)}</p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-stone">{q.disclaimer} Extra charges listed below are not included in this total.</p>
          </section>

          {/* Materials */}
          <section>
            <h2 className="font-display text-lg font-bold text-navy">Materials and specification</h2>
            <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-navy/10">
              <table className="w-full text-sm">
                <thead className="bg-sand text-left text-xs uppercase tracking-wider text-stone">
                  <tr>
                    <th className="px-4 py-3">Material</th>
                    <th className="px-4 py-3">Selected</th>
                    <th className="px-4 py-3 text-right">Rate</th>
                  </tr>
                </thead>
                {sections.map(([name, list]) => (
                  <tbody key={name} className="print-avoid divide-y divide-navy/5">
                    <tr>
                      <td colSpan={3} className="bg-cream px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.2em] text-navy">
                        {name}
                      </td>
                    </tr>
                    {list.map((l) => {
                      const up = l.optionNo !== 1;
                      return (
                        <tr key={l.materialId} className={up ? "bg-accent/[0.04]" : ""}>
                          <td className="px-4 py-3 align-top font-medium text-ink">{l.material}</td>
                          <td className="px-4 py-3 align-top">
                            <span className="flex items-start gap-2">
                              {up ? <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> : <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />}
                              <span>
                                <span className="block font-semibold text-ink">{l.option}</span>
                                {l.specification && <span className="block text-xs text-stone">{l.specification}</span>}
                              </span>
                            </span>
                          </td>
                          <td className={`whitespace-nowrap px-4 py-3 text-right align-top font-semibold ${up ? "text-accent-dark" : "text-emerald-700"}`}>
                            {!up ? "Included" : l.extra ? `+ ${inr(l.extra)}/sq ft` : "Same rate"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                ))}
              </table>
            </div>
          </section>

          {/* Scope */}
          {scope.length > 0 && (
            <section>
              <h2 className="font-display text-lg font-bold text-navy">What is included</h2>
              <div className="mt-4 space-y-5">
                {scope.map(([name, items]) => (
                  <div key={name} className="print-avoid">
                    <h3 className="mb-2 border-b border-navy/10 pb-1 font-display text-xs font-bold uppercase tracking-[0.2em] text-stone">{name}</h3>
                    <dl className="grid gap-x-6 gap-y-2 text-sm md:grid-cols-2">
                      {items.map((s, i) => {
                        const l = s.materialId ? chosen.get(s.materialId) : undefined;
                        const lines = l ? [l.option] : splitLines(s.includedText).slice(0, 1);
                        return (
                          <div key={`${s.item}-${i}`} className="flex justify-between gap-3 border-b border-dashed border-navy/5 py-1">
                            <dt className="text-stone">{s.item}</dt>
                            <dd className="text-right font-medium text-ink">
                              {lines[0] ?? "-"}
                              {s.note && <span className="block text-[11px] font-normal text-amber-700">{s.note}</span>}
                            </dd>
                          </div>
                        );
                      })}
                    </dl>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Extra charges */}
          {q.extraCharges.length > 0 && (
            <section className="print-avoid">
              <h2 className="font-display text-lg font-bold text-navy">Extra charges (not included)</h2>
              <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-navy/10">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-navy/5">
                    {q.extraCharges.map((e) => (
                      <tr key={e.work}>
                        <td className="px-4 py-2.5">
                          <span className="font-medium text-ink">{e.work}</span>
                          {e.detail && <span className="block text-xs text-stone">{e.detail}</span>}
                        </td>
                        <td className="whitespace-nowrap px-4 py-2.5 text-right font-semibold text-navy">
                          {typeof e.rate === "number" ? `${inr(e.rate)}${e.unit ? ` / ${e.unit}` : ""}` : (e.rateText ?? "On quote")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Terms */}
          {q.terms.length > 0 && (
            <section>
              <h2 className="font-display text-lg font-bold text-navy">Terms and conditions</h2>
              {q.terms.map((g) => (
                <ol key={g.title} className="mt-4 grid gap-x-6 gap-y-1.5 text-xs leading-relaxed md:grid-cols-2">
                  {g.items.map((t, i) => (
                    <li key={`${t.title}-${i}`} className="print-avoid flex gap-2">
                      <span className="w-5 shrink-0 text-stone">{i + 1}.</span>
                      <span>
                        <b className="text-navy">{t.title}:</b> <span className="text-ink/80">{t.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              ))}
            </section>
          )}

          <footer className="print-avoid flex flex-wrap items-end justify-between gap-6 border-t border-navy/10 pt-8 text-sm">
            <p className="max-w-sm text-xs text-stone">
              Generated with the Sunvika cost estimator. Reference {q.quoteNo}. A site visit, approved drawings and a signed BOQ fix the final price.
            </p>
            <div className="text-right">
              <div className="ml-auto h-12 w-48 border-b border-navy/30" />
              <p className="mt-2 font-semibold text-navy">For {site.fullName}</p>
            </div>
          </footer>
        </div>
      </article>
    </div>
  );
}

function Row({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <tr className={strong ? "bg-cream" : ""}>
      <td className={`px-5 py-3 ${strong ? "font-semibold text-navy" : "text-stone"}`}>{label}</td>
      <td className={`px-5 py-3 text-right ${strong ? "font-display text-lg font-bold text-navy" : "font-semibold text-ink"}`}>{value}</td>
    </tr>
  );
}
