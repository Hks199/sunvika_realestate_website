/**
 * Construction cost estimator: types and the calculation.
 * Data comes from the Sunvika API (imported from the estimator Excel file in the admin panel).
 *
 *   final rate per sq ft = package rate + Σ extra of each selected option
 *   total                = final rate × built-up area
 *
 * The API repeats this calculation when a quotation is saved, so the number a customer
 * receives can never differ from what this page showed.
 */

export interface EstimatorOption {
  optionNo: number;
  code: string;
  name: string;
  specification?: string;
  extra: number;
}

export interface EstimatorMaterial {
  materialId: string;
  name: string;
  section: string;
  options: EstimatorOption[];
}

export interface ScopeItem {
  scopeId?: string;
  section: string;
  item: string;
  description?: string;
  includedText?: string;
  note?: string;
  materialId?: string;
}

export interface PackageSummary {
  packageId: string;
  category: string;
  categoryLabel: string;
  categoryKey: string;
  tier: string;
  name: string;
  rate: number;
  maxRate: number;
  tagline?: string;
  bestFor?: string;
  materialCount: number;
  optionCount: number;
  scopeCount: number;
  sections: string[];
}

export interface EstimatorPackage extends Omit<PackageSummary, "maxRate" | "materialCount" | "optionCount" | "scopeCount" | "sections"> {
  materials: EstimatorMaterial[];
  scope: ScopeItem[];
}

export interface ExtraCharge {
  work: string;
  detail?: string;
  unit?: string;
  rate?: number | null;
  rateText?: string;
  appliesTo: string[];
}

export interface TermGroup {
  title: string;
  appliesTo: string[];
  items: { title: string; text: string }[];
}

export interface EstimatorOverview {
  categories: { key: string; label: string; name: string; fromRate: number; packages: string[] }[];
  packages: PackageSummary[];
  combinedSavings: { tier: string; separate: number; combined: number; saving: number }[];
  extraCharges: ExtraCharge[];
  termGroups: TermGroup[];
  disclaimer: string;
  quoteValidityDays: number;
}

export type Choices = Record<string, number>;

export interface PricedLine {
  material: EstimatorMaterial;
  option: EstimatorOption;
  upgraded: boolean;
}

export function priceOf(pkg: Pick<EstimatorPackage, "rate" | "materials">, area: number, choices: Choices) {
  const lines: PricedLine[] = pkg.materials.map((m) => {
    const first = m.options[0]!;
    const option = m.options.find((o) => o.optionNo === (choices[m.materialId] ?? first.optionNo)) ?? first;
    return { material: m, option, upgraded: option.optionNo !== first.optionNo };
  });
  const upgrades = lines.reduce((s, l) => s + l.option.extra, 0);
  const finalRate = pkg.rate + upgrades;
  const safeArea = Number.isFinite(area) && area > 0 ? area : 0;
  return { lines, upgrades, finalRate, total: Math.round(finalRate * safeArea) };
}

/** Group by a key, keeping first-seen order. */
export function groupBy<T>(items: T[], key: (item: T) => string) {
  const map = new Map<string, T[]>();
  for (const item of items) {
    const k = key(item);
    const list = map.get(k);
    if (list) list.push(item);
    else map.set(k, [item]);
  }
  return [...map.entries()];
}

export const applies = (list: string[], label: string) => list.length === 0 || list.includes(label);

export const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/** ₹21.6 L, ₹1.48 Cr: how totals are read in India. */
export function inrShort(n: number) {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2).replace(/\.?0+$/, "")} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2).replace(/\.?0+$/, "")} L`;
  return inr(n);
}

export const extraLabel = (o: EstimatorOption, isFirst: boolean) =>
  isFirst ? "Included" : o.extra === 0 ? "Same rate" : `+ ₹${o.extra.toLocaleString("en-IN")} / sq ft`;

/** Included text can hold "Name\nSpecification": split it for display. */
export const splitLines = (text?: string) => (text ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
