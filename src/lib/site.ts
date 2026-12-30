// Central company details. Edit these values to update the whole site.
export const site = {
  name: "Sunvika",
  url: "https://www.sunvika.in", // your live domain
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
    "https://www.google.com/maps?q=VIP+Road+Raipur+Chhattisgarh&output=embed",
  founded: 2008,
  socials: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
    youtube: "#",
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
