import { cacheLife, cacheTag } from "next/cache";
import { heroSlides as builtInSlides, partners as builtInPartners, process as builtInProcess, services as builtInServices, testimonials as builtInTestimonials, whyUs as builtInWhyUs, type HeroSlide } from "./content";
import { projects as builtInProjects, type Project, type ProjectCategory, type ProjectStatus } from "./projects";
import { site as builtInSite, stats as builtInStats } from "./site";
import type { EstimatorOverview, EstimatorPackage } from "./estimator";

/**
 * Everything the website shows comes from the Sunvika API (managed in the admin panel).
 *
 * Caching: each read is cached for a minute and tagged. When someone saves in the admin
 * panel, the API calls /api/revalidate with the tag, so the change shows on the next visit.
 * If the API is down or not configured, the built-in content in src/lib is used and the
 * API is tried again within a minute, so the site never breaks.
 *
 * Tags: keep in sync with svk_realestate_website_backend/src/services/revalidate.service.ts.
 */
export const CACHE_TAGS = ["site", "projects", "services", "testimonials", "estimator"] as const;
export type CacheTag = (typeof CACHE_TAGS)[number];

const API = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

async function fetchApi<T>(path: string): Promise<T | null> {
  if (!API) return null;
  try {
    const res = await fetch(`${API}/api/v1${path}`, { signal: AbortSignal.timeout(5000), headers: { Accept: "application/json" } });
    if (!res.ok) return null;
    const body = (await res.json()) as { success: boolean; data: T };
    return body.success ? body.data : null;
  } catch {
    return null;
  }
}

/**
 * Cache lifetime. Live data is re-read from the API at most once a minute, so an admin
 * change shows within about a minute even if the API's refresh call never arrives
 * (wrong secret, website address not set on the API). When that call does arrive, the
 * change shows on the very next view. Kept up to a day, so a brief API outage never
 * blanks the site. The built-in fallback is retried within a minute too.
 */
function lifetime(live: boolean) {
  if (live) cacheLife({ stale: 60, revalidate: 60, expire: 86400 });
  else cacheLife("minutes");
}

/* ───────────── Site (company, contact, home-page sections) ───────────── */

export type SiteInfo = typeof builtInSite & { logo?: string };
export type Stat = { value: number; suffix: string; label: string; decimals?: number };
export type WhyItem = { icon: string; title: string; text: string };
export type Step = { step: string; title: string; text: string };

export interface SiteData {
  site: SiteInfo;
  stats: Stat[];
  heroSlides: HeroSlide[];
  whyUs: WhyItem[];
  process: Step[];
  partners: string[];
  seo: { title?: string; description?: string; keywords: string[]; ogImage?: string };
}

interface ApiSite {
  company: { name: string; fullName: string; tagline?: string; description?: string; founded?: number; logo?: string };
  contact: { phone: string; whatsapp?: string; email?: string; address?: string; hours?: string; mapEmbed?: string };
  socials: Partial<Record<"facebook" | "instagram" | "linkedin" | "youtube" | "x", string>>;
  stats: { value: number; suffix?: string; label: string; decimals?: number }[];
  heroSlides: { key: string; service: string; eyebrow?: string; title: string; text?: string; href: string; cta: string; video?: string; poster?: string; isActive: boolean }[];
  whyUs: WhyItem[];
  process: { title: string; text?: string }[];
  partners: string[];
  seo: { title?: string; description?: string; keywords?: string[]; ogImage?: string };
  brochure?: { url?: string; label?: string };
  rateCard?: { url?: string; label?: string };
}

const digits = (phone: string) => phone.replace(/\D/g, "");
/** Indian numbers typed without the country code get +91. */
const intl = (phone: string) => {
  const d = digits(phone);
  return d.length === 10 ? `91${d}` : d.replace(/^0/, "91");
};

/** "We build *what lasts* for generations." → ["We build", { accent: "what lasts" }, "for generations."] */
export function parseTitle(title: string): HeroSlide["title"] {
  return title
    .split(/(\*[^*]+\*)/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => (part.startsWith("*") && part.endsWith("*") ? { accent: part.slice(1, -1) } : part));
}

const builtIn: SiteData = {
  site: builtInSite,
  stats: builtInStats.map((s) => ({ ...s })),
  heroSlides: builtInSlides,
  whyUs: builtInWhyUs.map((w) => ({ ...w })),
  process: builtInProcess,
  partners: builtInPartners,
  seo: { keywords: [] },
};

function toSiteData(a: ApiSite): SiteData {
  const phone = a.contact.phone || builtInSite.phone;
  const whatsapp = a.contact.whatsapp || phone;
  const social = (v?: string) => (v && v !== "#" ? v : "");
  return {
    site: {
      ...builtInSite,
      name: a.company.name,
      fullName: a.company.fullName,
      tagline: a.company.tagline ?? "",
      description: a.company.description ?? "",
      founded: a.company.founded ?? builtInSite.founded,
      logo: a.company.logo || undefined,
      phone,
      phoneHref: `tel:+${intl(phone)}`,
      whatsappHref: `https://wa.me/${intl(whatsapp)}`,
      email: a.contact.email ?? "",
      address: a.contact.address ?? "",
      hours: a.contact.hours ?? "",
      mapEmbed: a.contact.mapEmbed || builtInSite.mapEmbed,
      socials: {
        facebook: social(a.socials.facebook),
        instagram: social(a.socials.instagram),
        linkedin: social(a.socials.linkedin),
        youtube: social(a.socials.youtube),
      },
      // Until the API has a brochure section, the built-in brochure is used. An empty url hides the button.
      brochure: a.brochure
        ? { url: a.brochure.url ?? "", label: a.brochure.label || builtInSite.brochure.label }
        : builtInSite.brochure,
      rateCard: a.rateCard
        ? { url: a.rateCard.url ?? "", label: a.rateCard.label || builtInSite.rateCard.label }
        : builtInSite.rateCard,
    },
    stats: a.stats.map((s) => ({
      value: s.value,
      suffix: s.suffix ?? "",
      label: s.label,
      decimals: s.decimals ?? (Number.isInteger(s.value) ? undefined : 1),
    })),
    heroSlides: a.heroSlides
      .filter((s) => s.isActive)
      .map((s) => ({
        id: s.key,
        service: s.service,
        eyebrow: s.eyebrow ?? "",
        title: parseTitle(s.title),
        text: s.text ?? "",
        href: s.href,
        cta: s.cta,
        video: s.video || undefined,
        poster: s.poster || undefined,
      })),
    whyUs: a.whyUs,
    process: a.process.map((p, i) => ({ step: String(i + 1).padStart(2, "0"), title: p.title, text: p.text ?? "" })),
    partners: a.partners,
    seo: { ...a.seo, keywords: a.seo.keywords ?? [] },
  };
}

export async function getSite(): Promise<SiteData> {
  "use cache";
  cacheTag("site");
  const data = await fetchApi<ApiSite>("/site");
  lifetime(!!data);
  if (!data) return builtIn;
  const mapped = toSiteData(data);
  // An admin may hide every slide; the hero then falls back to the built-in ones.
  if (!mapped.heroSlides.length) mapped.heroSlides = builtInSlides;
  return mapped;
}

/* ───────────── Projects ───────────── */

interface ApiProject {
  slug: string;
  name: string;
  tagline?: string;
  category: ProjectCategory;
  status: ProjectStatus;
  location: { locality: string; city?: string };
  price?: { label?: string };
  configurationLabel?: string;
  configurations?: { label: string }[];
  area?: { min?: number; max?: number; unit?: string };
  inventory?: { total?: number; unitLabel?: string };
  possession?: { label?: string; date?: string };
  rera?: { number?: string; status?: string };
  media: { cover: string; gallery?: string[]; brochure?: string; video?: string };
  description?: string;
  highlights?: string[];
  amenities?: string[];
  isFeatured?: boolean;
}

const n =(v: number) => new Intl.NumberFormat("en-IN").format(v);

function toProject(p: ApiProject): Project {
  const { min, max, unit = "sq. ft." } = p.area ?? {};
  const area = min && max && min !== max ? `${n(min)} – ${n(max)} ${unit}` : min || max ? `${n((min || max)!)} ${unit}` : "";
  return {
    slug: p.slug,
    name: p.name,
    tagline: p.tagline ?? "",
    category: p.category,
    status: p.status,
    location: [p.location.locality, p.location.city].filter(Boolean).join(", "),
    price: p.price?.label || "Price on request",
    configuration: p.configurationLabel || (p.configurations ?? []).map((c) => c.label).join(", "),
    area,
    units: p.inventory?.total ? `${p.inventory.total} ${p.inventory.unitLabel ?? "units"}` : "",
    possession:
      p.possession?.label ||
      (p.possession?.date ? new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric" }).format(new Date(p.possession.date)) : ""),
    rera: p.rera?.number || p.rera?.status || "",
    image: p.media.cover,
    gallery: p.media.gallery ?? [],
    description: p.description ?? "",
    highlights: p.highlights ?? [],
    amenities: p.amenities ?? [],
    brochure: p.media.brochure,
    video: p.media.video || undefined,
    featured: Boolean(p.isFeatured),
  };
}

/**
 * The home page's "Featured projects": the projects marked Featured in the admin panel,
 * in the admin's order. If none is marked, the first published ones are shown instead,
 * so the section is never empty.
 */
export function featuredProjects(projects: Project[], limit = 6): Project[] {
  const featured = projects.filter((p) => p.featured);
  return (featured.length ? featured : projects).slice(0, limit);
}

/** Published projects, featured first (as ordered in the admin panel). */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheTag("projects");
  const data = await fetchApi<ApiProject[]>("/projects?limit=100&sort=featured");
  lifetime(!!data);
  return data ? data.map(toProject) : builtInProjects;
}

export async function getProject(slug: string): Promise<Project | null> {
  "use cache";
  cacheTag("projects");
  if (!API) {
    lifetime(false);
    return builtInProjects.find((p) => p.slug === slug) ?? null;
  }
  try {
    const res = await fetch(`${API}/api/v1/projects/${encodeURIComponent(slug)}`, { signal: AbortSignal.timeout(5000) });
    if (res.status === 404) {
      lifetime(true);
      return null;
    }
    if (!res.ok) throw new Error(String(res.status));
    const body = (await res.json()) as { data: ApiProject };
    lifetime(true);
    return toProject(body.data);
  } catch {
    lifetime(false);
    return builtInProjects.find((p) => p.slug === slug) ?? null;
  }
}

/* ───────────── Services ───────────── */

export interface ServiceItem {
  icon: string;
  title: string;
  text: string;
  image: string;
  href?: string;
  features: string[];
}

interface ApiService {
  title: string;
  summary: string;
  icon?: string;
  image?: string;
  href?: string;
  features?: string[];
}

export async function getServices(): Promise<ServiceItem[]> {
  "use cache";
  cacheTag("services");
  const data = await fetchApi<ApiService[]>("/services");
  lifetime(!!data);
  if (!data) return builtInServices.map((s) => ({ ...s, features: [] }));
  return data.map((s) => ({
    icon: s.icon || "Building2",
    title: s.title,
    text: s.summary,
    image: s.image || builtInServices[0].image,
    href: s.href || undefined,
    features: s.features ?? [],
  }));
}

/* ───────────── Testimonials ───────────── */

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  rating: number;
}

/**
 * Published reviews only. With the API connected, an empty list means "none published yet"
 * and the section is hidden: placeholder reviews are never shown as if they were real.
 */
export async function getTestimonials(): Promise<TestimonialItem[]> {
  "use cache";
  cacheTag("testimonials");
  const data = await fetchApi<{ quote: string; name: string; role?: string; rating?: number }[]>("/testimonials?limit=20");
  lifetime(!!data);
  if (!data) return API ? [] : builtInTestimonials.map((t) => ({ ...t, rating: 5 }));
  return data.map((t) => ({ quote: t.quote, name: t.name, role: t.role ?? "", rating: t.rating ?? 5 }));
}

/* ───────────── Construction cost estimator ─────────────
   No built-in fallback: rates live only in the database (imported from the
   estimator Excel file), so the page offers a call instead when the API is down. */

export async function getEstimator(): Promise<EstimatorOverview | null> {
  "use cache";
  cacheTag("estimator");
  const data = await fetchApi<EstimatorOverview>("/estimator");
  lifetime(Boolean(data?.packages.length));
  return data?.packages.length ? data : null;
}

export async function getEstimatorPackage(packageId: string): Promise<EstimatorPackage | null> {
  "use cache";
  cacheTag("estimator");
  if (!/^[A-Z0-9-]{1,30}$/i.test(packageId)) return null;
  const data = await fetchApi<EstimatorPackage>(`/estimator/packages/${encodeURIComponent(packageId.toUpperCase())}`);
  lifetime(Boolean(data));
  return data;
}
