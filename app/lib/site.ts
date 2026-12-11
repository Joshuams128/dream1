// Shared content for the site: contact details, services and client logos.

export const CONTACT = {
  phone: "416-738-8654",
  phoneHref: "tel:4167388654",
  email: "info@buildwithdream.com",
  emailHref: "mailto:info@buildwithdream.com",
  instagram: "https://www.instagram.com/dreamcontractors_inc/?hl=en",
  facebook: "https://www.facebook.com/p/Dream-contractors-100057319486721/",
  area: "Durham Region and the GTA",
};

// Formspree form that receives quote requests (same form as the old contact page).
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mkgdlkvz";

// The project types offered in the quote form. "Something else" opens a text box.
export const PROJECT_TYPES = [
  "Kitchen",
  "Washroom",
  "Basement",
  "Full home",
  "Office",
  "Something else",
] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];

export type Service = {
  slug: string;
  href: string;
  name: string;
  short: string;
  quoteType: ProjectType;
  image: string;
  portfolioCategory?: string;
};

export const SERVICES: Service[] = [
  {
    slug: "kitchen",
    href: "/kitchen-renovation",
    name: "Kitchen renovations",
    short: "Layouts, cabinetry, counters and lighting, built for how you cook and gather.",
    quoteType: "Kitchen",
    image: "/web/kitchen-1.jpg",
    portfolioCategory: "Kitchen",
  },
  {
    slug: "washroom",
    href: "/bathrooms",
    name: "Washroom renovations",
    short: "Showers, tile, vanities and fixtures, from a quick refresh to a full overhaul.",
    quoteType: "Washroom",
    image: "/web/washroom.jpg",
    portfolioCategory: "Washroom",
  },
  {
    slug: "basement",
    href: "/basement-renovations",
    name: "Basement renovations",
    short: "Family rooms, home gyms, offices and built-ins that add space and value.",
    quoteType: "Basement",
    image: "/web/basement-5.jpg",
    portfolioCategory: "Basements",
  },
  {
    slug: "home",
    href: "/home-transformation",
    name: "Full-home renovations",
    short: "Modern upgrades and smarter layouts across every room of your home.",
    quoteType: "Full home",
    image: "/web/stone.jpg",
    portfolioCategory: "Home Transformations",
  },
  {
    slug: "office",
    href: "/office-renovations",
    name: "Office renovations",
    short: "Reception areas, private offices and boardrooms that reflect your brand.",
    quoteType: "Office",
    image: "/web/niro-hero.jpg",
  },
];

export const CLIENTS = [
  { name: "EastFM", logo: "/eastfm_logo.png" },
  { name: "Niro Law", logo: "/niro-law-scale.png" },
  { name: "Vishnu Mandir", logo: "/Vishnu-Mandir-Logo.png" },
  { name: "Desjardins Insurance", logo: "/insurance-logo-small.png" },
];

export const PROCESS = [
  {
    title: "Tell us about your project",
    text: "Send a quick quote request or give us a call. A few details are all we need to start.",
  },
  {
    title: "Plan and design",
    text: "We work through the layout, finishes and budget with you, so you know what you're getting.",
  },
  {
    title: "Build and finish",
    text: "We manage the work from construction to installation and keep you updated along the way.",
  },
];
