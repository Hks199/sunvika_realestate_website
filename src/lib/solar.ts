import { photo } from "./site";

export type Segment = "residential" | "commercial";

export const solarImages = {
  hero: photo("photo-1508514177221-188b1cf16e9d", 2400),
  residential: photo("photo-1624397640148-949b1732bb0a", 1400),
  commercial: photo("photo-1613665813446-82a78c468a1d", 1400),
  install: photo("photo-1559302504-64aae6ca6b6d", 1400),
};

export const segments: Record<
  Segment,
  {
    label: string;
    title: string;
    tagline: string;
    text: string;
    image: string;
    points: string[];
    facts: { value: string; label: string }[];
    packages: { size: string; fit: string; units: string }[];
  }
> = {
  residential: {
    label: "Residential",
    title: "Rooftop solar for homes",
    tagline: "Your roof, your own power plant",
    text: "Clean, quiet power for independent houses, villas and apartment societies. We size the system to your bill, take care of the subsidy paperwork, and install it in a few days.",
    image: solarImages.residential,
    points: [
      "On-grid, hybrid (with battery backup) and off-grid systems",
      "PM Surya Ghar subsidy application handled end to end",
      "Elevated structures that keep your terrace usable",
      "Net-metering approval from your electricity board",
    ],
    facts: [
      { value: "1–10 kW", label: "Typical home system" },
      { value: "2–3 days", label: "On-site installation" },
      { value: "₹78,000", label: "Max. central subsidy*" },
    ],
    packages: [
      { size: "3 kW", fit: "1–2 BHK homes", units: "~360 units / month" },
      { size: "5 kW", fit: "3 BHK family homes", units: "~600 units / month" },
      { size: "10 kW", fit: "Villas & large homes", units: "~1,200 units / month" },
    ],
  },
  commercial: {
    label: "Commercial",
    title: "Solar for business & industry",
    tagline: "Cut operating costs from day one",
    text: "Rooftop and ground-mounted plants for shops, offices, schools, hospitals, hotels, factories and warehouses, engineered to lower your power cost for the next 25 years.",
    image: solarImages.commercial,
    points: [
      "Rooftop, carport and ground-mounted plants up to 1 MW+",
      "Buy outright (CAPEX) or pay per unit with zero upfront (RESCO)",
      "Tax benefits such as accelerated depreciation (ask your CA)",
      "Remote performance monitoring and annual maintenance",
    ],
    facts: [
      { value: "1 MW+", label: "Plant capacity, from 25 kW" },
      { value: "3–5 years", label: "Typical payback" },
      { value: "24 × 7", label: "Remote monitoring" },
    ],
    packages: [
      { size: "25 kW", fit: "Shops, offices & clinics", units: "~3,000 units / month" },
      { size: "100 kW", fit: "Schools, hospitals & hotels", units: "~12,000 units / month" },
      { size: "500 kW+", fit: "Factories & warehouses", units: "~60,000+ units / month" },
    ],
  },
};

export const solarBenefits = [
  { icon: "IndianRupee", title: "Up to 90% lower bills", text: "Your roof makes most of the power you use, so the meter barely moves." },
  { icon: "BadgePercent", title: "Government subsidy", text: "Eligible homes get central subsidy under PM Surya Ghar. We do the paperwork." },
  { icon: "ShieldCheck", title: "25-year warranty", text: "Tier-1 panels with a 25-year performance warranty and 5+ years on inverters." },
  { icon: "UtilityPole", title: "Net metering", text: "Surplus units go to the grid and are credited against your bill." },
  { icon: "Smartphone", title: "Live monitoring app", text: "Watch generation and savings in real time, right from your phone." },
  { icon: "Leaf", title: "Greener property", text: "Cut tonnes of CO₂ every year and add lasting value to your building." },
] as const;

export const solarSteps = [
  { icon: "ScanLine", title: "Free site survey", text: "We inspect your roof, check shadows and study 12 months of electricity bills." },
  { icon: "Ruler", title: "Custom design", text: "A system sized to your usage, with a 3D layout and a generation report." },
  { icon: "ClipboardCheck", title: "Subsidy & approvals", text: "Portal registration, subsidy application and electricity board approvals." },
  { icon: "Wrench", title: "Installation", text: "Certified engineers install the structure, panels, inverter and safety gear." },
  { icon: "PlugZap", title: "Net meter & go-live", text: "Net meter installation, inspection and commissioning of your plant." },
  { icon: "Gauge", title: "Monitoring & care", text: "App monitoring, periodic cleaning and maintenance for years to come." },
] as const;

export const solarFlow = [
  { icon: "Sun", title: "Sunlight", text: "Falls on your panels all day" },
  { icon: "SolarPanel", title: "Solar panels", text: "Convert light to DC power" },
  { icon: "Zap", title: "Inverter", text: "Turns DC into usable AC" },
  { icon: "HousePlug", title: "Your building", text: "Runs lights, AC & machines" },
  { icon: "UtilityPole", title: "Grid", text: "Surplus earns bill credits" },
] as const;

export const solarFaqs = [
  {
    q: "How much roof space do I need?",
    a: "Roughly 100 sq. ft. of shadow-free roof per kW. A typical 3 kW home system needs about 300 sq. ft. Our survey confirms the exact layout.",
  },
  {
    q: "Does solar work in the monsoon or on cloudy days?",
    a: "Yes. Panels still generate on cloudy days, at lower output. With net metering the extra units you export on sunny days balance out the lower months.",
  },
  {
    q: "Who is eligible for the government subsidy?",
    a: "Residential grid-connected rooftop systems are eligible for central subsidy under PM Surya Ghar: Muft Bijli Yojana, currently up to ₹78,000 for systems of 3 kW and above. We register you on the national portal and file the claim.",
  },
  {
    q: "Do I need batteries?",
    a: "Not for an on-grid system: the grid acts as your battery through net metering. If you face frequent power cuts, a hybrid system with battery backup keeps essentials running.",
  },
  {
    q: "How long does installation take?",
    a: "A home system is installed in 2–3 days once approvals are in place. Commercial plants usually take 2–8 weeks depending on size. Net-meter approval timelines depend on your electricity board.",
  },
  {
    q: "What maintenance does it need?",
    a: "Very little. Rinse the panels every few weeks to remove dust, and we recommend an annual check-up. Our maintenance plans cover cleaning, inspection and monitoring.",
  },
];

/* ───────── Savings calculator assumptions (edit to match local rates) ───────── */
export const calc = {
  unitsPerKwMonth: 120, // average generation in central India (~4 units/kW/day)
  panelWatt: 550,
  sqftPerKw: 100,
  kgCo2PerUnit: 0.82, // grid emission factor
  kgCo2PerTreeYear: 21,
  billOffset: 0.9, // fixed & demand charges remain on the bill
  residential: { tariff: 7, costPerKw: 58000, min: 1000, max: 15000, step: 500, initial: 3000 },
  commercial: { tariff: 9, costPerKw: 45000, min: 20000, max: 1000000, step: 10000, initial: 150000 },
};

/** Central subsidy for residential rooftop (PM Surya Ghar): ₹30k/kW up to 2 kW, ₹18k for the 3rd kW, max ₹78k. */
export const residentialSubsidy = (kw: number) =>
  Math.round(Math.min(kw, 2) * 30000 + Math.max(0, Math.min(kw - 2, 1)) * 18000);
