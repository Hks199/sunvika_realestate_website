import { photo } from "./site";

export const services = [
  {
    icon: "Building2",
    title: "Residential Development",
    text: "Apartments and townships planned around light, ventilation and community, built to last decades.",
    image: photo("photo-1545324418-cc1a3fa10c00", 900),
  },
  {
    icon: "Home",
    title: "Villas & Custom Homes",
    text: "Your plot, your vision. We design and build bespoke homes from foundation to finishing.",
    image: photo("photo-1600596542815-ffad4c1539a9", 900),
  },
  {
    icon: "Landmark",
    title: "Commercial Construction",
    text: "Retail, offices and mixed-use buildings engineered for footfall, efficiency and long-term value.",
    image: photo("photo-1486406146926-c627a92ad1ab", 900),
  },
  {
    icon: "HardHat",
    title: "Turnkey Contracting",
    text: "End-to-end civil construction with fixed budgets, weekly progress reports and quality audits.",
    image: photo("photo-1541888946425-d81bb19240f5", 900),
  },
  {
    icon: "Sofa",
    title: "Interior Design",
    text: "Modern, functional interiors, from modular kitchens to complete home styling.",
    image: photo("photo-1600607687939-ce8a6c25118c", 900),
  },
  {
    icon: "Hammer",
    title: "Renovation & Remodelling",
    text: "Give an old property a new life with structural upgrades, extensions and modern finishes.",
    image: photo("photo-1503387762-592deb58ef4e", 900),
  },
  {
    icon: "Sun",
    title: "Residential Solar",
    text: "Rooftop solar for homes and societies, with subsidy support and net metering. Cut your bill by up to 90%.",
    image: photo("photo-1624397640148-949b1732bb0a", 900),
    href: "/solar#residential",
  },
  {
    icon: "Factory",
    title: "Commercial Solar",
    text: "Rooftop and ground-mounted plants for shops, offices, schools and factories, from 25 kW to 1 MW+.",
    image: photo("photo-1613665813446-82a78c468a1d", 900),
    href: "/solar#commercial",
  },
] as const;

export const whyUs = [
  {
    icon: "ShieldCheck",
    title: "RERA registered & transparent",
    text: "Clear titles, approved plans and no hidden charges. Every document is shared upfront.",
  },
  {
    icon: "CalendarCheck",
    title: "On-time possession",
    text: "A track record of delivering on schedule, backed by disciplined project management.",
  },
  {
    icon: "Gem",
    title: "Premium materials",
    text: "Branded cement, steel and fittings, tested in-house at every stage of construction.",
  },
  {
    icon: "Handshake",
    title: "Lifetime relationship",
    text: "Dedicated after-sales support and maintenance long after you get your keys.",
  },
] as const;

export const process = [
  { step: "01", title: "Consultation", text: "Understand your needs, budget and timeline." },
  { step: "02", title: "Design & Planning", text: "Architecture, structural design and approvals." },
  { step: "03", title: "Construction", text: "Quality-controlled build with live progress updates." },
  { step: "04", title: "Handover", text: "Inspection, documentation and your keys, on time." },
];

// Placeholder reviews: replace with real feedback from your clients.
export const testimonials = [
  {
    quote:
      "From the first site visit to the day we got our keys, the team was transparent about every detail. Our home was handed over exactly when they promised.",
    name: "Client name",
    role: "Homeowner, Palm Villas",
  },
  {
    quote:
      "We hired Sunvika to build our house on our own plot. The weekly updates and fixed pricing meant zero surprises. The finishing quality is outstanding.",
    name: "Client name",
    role: "Custom home client",
  },
  {
    quote:
      "Our showroom at Trade Square gets great footfall. The construction quality and the way the building is managed have exceeded our expectations.",
    name: "Client name",
    role: "Business owner, Trade Square",
  },
];

// Placeholder: list only brands and banks you actually work with.
export const partners = [
  "UltraTech",
  "Tata Steel",
  "Asian Paints",
  "Jaquar",
  "Kajaria",
  "Schneider",
  "HDFC Bank",
  "SBI Home Loans",
];
