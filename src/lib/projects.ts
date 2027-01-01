import { photo } from "./site";

export type ProjectStatus = "Ongoing" | "Completed" | "Upcoming";
export type ProjectCategory = "Residential" | "Villas" | "Commercial" | "Plots";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  status: ProjectStatus;
  location: string;
  price: string;
  configuration: string;
  area: string;
  units: string;
  possession: string;
  rera: string;
  image: string;
  gallery: string[];
  description: string;
  highlights: string[];
  amenities: string[];
  brochure?: string;
  /** Walk-through video: an uploaded MP4/WebM file or a YouTube link (set in the admin panel). */
  video?: string;
  /** Shown in the home page's "Featured projects" section (set in the admin panel). */
  featured?: boolean;
}

// Sample projects: replace with your real portfolio.
export const projects: Project[] = [
  {
    slug: "sunvika-aurum-heights",
    name: "Aurum Heights",
    tagline: "Sky residences above the city",
    category: "Residential",
    status: "Ongoing",
    location: "VIP Road, Raipur",
    price: "₹ 68 L onwards",
    configuration: "2, 3 & 4 BHK",
    area: "1,150 – 2,600 sq. ft.",
    units: "184 apartments",
    possession: "Dec 2027",
    rera: "PCGRERA000000",
    image: photo("photo-1545324418-cc1a3fa10c00"),
    gallery: [
      photo("photo-1600607687939-ce8a6c25118c"),
      photo("photo-1600566753190-17f0baa2a6c3"),
      photo("photo-1600585154340-be6161a56a0c"),
    ],
    description:
      "Two 18-storey towers set in 3.2 acres of landscaped greens. Every home is planned for cross-ventilation and natural light, with large sundecks facing the city skyline and a 40,000 sq. ft. clubhouse at its heart.",
    highlights: [
      "Earthquake-resistant RCC framed structure",
      "75% open landscaped area",
      "Double-height entrance lobby",
      "Vastu-compliant layouts",
    ],
    amenities: [
      "Infinity pool",
      "Clubhouse",
      "Gymnasium",
      "Kids' play zone",
      "Jogging track",
      "24×7 security",
      "Power backup",
      "EV charging",
    ],
  },
  {
    slug: "sunvika-palm-villas",
    name: "Palm Villas",
    tagline: "Private villas in a gated township",
    category: "Villas",
    status: "Completed",
    location: "Kamal Vihar, Raipur",
    price: "₹ 1.45 Cr onwards",
    configuration: "4 BHK Duplex Villas",
    area: "2,800 – 3,400 sq. ft.",
    units: "64 villas",
    possession: "Ready to move",
    rera: "PCGRERA000001",
    image: photo("photo-1613490493576-7fde63acd811"),
    gallery: [
      photo("photo-1600596542815-ffad4c1539a9"),
      photo("photo-1512917774080-9991f1c4c750"),
      photo("photo-1600607687939-ce8a6c25118c"),
    ],
    description:
      "A boutique collection of 64 duplex villas, each with a private garden, terrace and two-car parking. Wide tree-lined avenues and an exclusive residents' club make this a calm retreat in the city.",
    highlights: [
      "Private garden & terrace with every villa",
      "Italian marble flooring in living areas",
      "Modular kitchen with chimney & hob",
      "Smart home automation ready",
    ],
    amenities: [
      "Residents' club",
      "Swimming pool",
      "Landscaped park",
      "Gated security",
      "Temple",
      "Party lawn",
    ],
  },
  {
    slug: "sunvika-trade-square",
    name: "Trade Square",
    tagline: "Grade-A retail & office address",
    category: "Commercial",
    status: "Ongoing",
    location: "Telibandha, Raipur",
    price: "₹ 42 L onwards",
    configuration: "Shops & Office Suites",
    area: "250 – 4,000 sq. ft.",
    units: "120 units",
    possession: "Jun 2027",
    rera: "PCGRERA000002",
    image: photo("photo-1486406146926-c627a92ad1ab"),
    gallery: [
      photo("photo-1497366216548-37526070297c"),
      photo("photo-1497366811353-6870744d04b2"),
      photo("photo-1486406146926-c627a92ad1ab"),
    ],
    description:
      "A glass-façade commercial landmark on the main road, with high-street retail on the lower floors and flexible office suites above. Designed for visibility, footfall and long-term rental yield.",
    highlights: [
      "Main-road frontage with high visibility",
      "Central air-conditioning",
      "High-speed elevators",
      "Ample basement parking",
    ],
    amenities: [
      "Food court",
      "Conference hall",
      "Power backup",
      "CCTV surveillance",
      "Fire safety systems",
      "Visitor parking",
    ],
  },
  {
    slug: "sunvika-green-meadows",
    name: "Green Meadows",
    tagline: "Affordable homes, premium living",
    category: "Residential",
    status: "Completed",
    location: "Amlidih, Raipur",
    price: "₹ 32 L onwards",
    configuration: "2 & 3 BHK",
    area: "980 – 1,450 sq. ft.",
    units: "260 apartments",
    possession: "Ready to move",
    rera: "PCGRERA000003",
    image: photo("photo-1460317442991-0ec209397118"),
    gallery: [
      photo("photo-1600566753190-17f0baa2a6c3"),
      photo("photo-1600585154340-be6161a56a0c"),
      photo("photo-1460317442991-0ec209397118"),
    ],
    description:
      "Thoughtfully planned homes for young families, close to schools, hospitals and the city's growth corridor. Delivered on schedule, with over 240 families already living here.",
    highlights: [
      "Delivered 4 months ahead of schedule",
      "Bank-approved for home loans",
      "Rain-water harvesting",
      "Solar-powered common areas",
    ],
    amenities: [
      "Community hall",
      "Gymnasium",
      "Children's park",
      "Senior citizen zone",
      "Covered parking",
      "24×7 water supply",
    ],
  },
  {
    slug: "sunvika-riverfront-plots",
    name: "Riverfront Enclave",
    tagline: "Approved plots to build your dream",
    category: "Plots",
    status: "Upcoming",
    location: "Nava Raipur",
    price: "₹ 18 L onwards",
    configuration: "Residential Plots",
    area: "1,200 – 3,000 sq. ft.",
    units: "150 plots",
    possession: "Mar 2027",
    rera: "Applied",
    image: photo("photo-1500382017468-9049fed747ef"),
    gallery: [
      photo("photo-1500382017468-9049fed747ef"),
      photo("photo-1564013799919-ab600027ffc6"),
      photo("photo-1600596542815-ffad4c1539a9"),
    ],
    description:
      "A gated plotted development in Nava Raipur's planned growth zone, with underground utilities, wide internal roads and a riverside promenade. Optional design-and-build packages are available from our construction team.",
    highlights: [
      "Clear title, approved layout",
      "30 & 40 ft. wide internal roads",
      "Underground drainage & cabling",
      "Optional turnkey construction",
    ],
    amenities: [
      "Gated entry",
      "Riverside walkway",
      "Street lighting",
      "Park & open gym",
      "Water supply",
      "Security cabin",
    ],
  },
  {
    slug: "sunvika-the-crest",
    name: "The Crest",
    tagline: "Limited-edition penthouses",
    category: "Residential",
    status: "Upcoming",
    location: "Shankar Nagar, Raipur",
    price: "₹ 2.2 Cr onwards",
    configuration: "4 & 5 BHK Penthouses",
    area: "3,800 – 5,200 sq. ft.",
    units: "24 residences",
    possession: "2028",
    rera: "Applied",
    image: photo("photo-1512917774080-9991f1c4c750"),
    gallery: [
      photo("photo-1600607687939-ce8a6c25118c"),
      photo("photo-1613490493576-7fde63acd811"),
      photo("photo-1600566753190-17f0baa2a6c3"),
    ],
    description:
      "Only 24 residences, two per floor, each with a private lift lobby and a wrap-around deck. Designed with an award-winning architecture studio for buyers who want the finest address in the city.",
    highlights: [
      "Private lift lobby for each residence",
      "Wrap-around sky decks",
      "Imported fittings & fixtures",
      "Concierge services",
    ],
    amenities: [
      "Rooftop pool",
      "Spa & sauna",
      "Private theatre",
      "Business lounge",
      "Valet parking",
      "Smart security",
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
