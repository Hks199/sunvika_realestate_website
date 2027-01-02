/**
 * The website's public address (for share links and search engines).
 * Set NEXT_PUBLIC_SITE_URL to your domain. On Vercel it falls back to the project's production address.
 */
const vercelUrl = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")).replace(/\/+$/, "");

// Central company details. Edit these values to update the whole site.
export const site = {
  name: "Sunvika",
  url: SITE_URL,
  fullName: "Sunvika Builders & Developers",
  tagline: "Powering Tomorrow, Building Today",
  description:
    "Sunvika Builders & Developers designs and builds premium homes, villas and commercial spaces with honest pricing, on-time delivery and uncompromising quality.",
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappHref: "https://wa.me/919876543210",
  email: "hello@sunvika.in",
  address: "2nd Floor, Sunvika House, VIP Road, Raipur, Chhattisgarh 492001",
  hours: "Mon – Sat, 10:00 AM – 7:00 PM",
  mapEmbed:
    "https://www.google.com/maps?q=Sunvika+Pvt.+Ltd.&ll=21.2309003,81.6396362&z=17&output=embed",
  founded: 2008,
  socials: {
    facebook: "https://www.facebook.com/sunvikaofficial",
    instagram: "https://www.instagram.com/sunvikaofficial",
    linkedin: "https://www.linkedin.com/in/hr-manager-70abb8441",
    youtube: "#",
  },
  /** Company brochure (PDF in S3, replaced from the admin panel: Site content → Brochure). Empty url hides the button. */
  brochure: {
    url: "https://api.sunvikahomes.com/uploads/2027/01/8082154a-38aa-439a-993c-b017c583a05f.pdf",
    label: "Brochure",
  },
  /** Rate card (PDF in S3, replaced from the admin panel: Site content → Downloads). Empty url hides the estimator button. */
  rateCard: {
    url: "https://api.sunvikahomes.com/uploads/2027/01/6848ebb8-542b-40f7-a1fc-33bd5bbfdbc7.pdf",
    label: "Download rate card",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/solar", label: "Solar" },
  { href: "/estimator", label: "Estimator" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  { value: 18, suffix: "+", label: "Years of excellence" },
  { value: 42, suffix: "", label: "Projects delivered" },
  { value: 3500, suffix: "+", label: "Happy families" },
  { value: 2.8, suffix: "M", label: "Sq. ft. constructed", decimals: 1 },
];

/** Unsplash helper: returns a cropped, compressed photo URL. */
export const photo = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
