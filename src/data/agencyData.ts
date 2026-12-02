export interface ServicePriceRow {
  item: string;
  price: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  startingPrice: string;
  description: string;
  iconName:
    | "Globe"
    | "Share2"
    | "Film"
    | "Target"
    | "Palette"
    | "ShieldCheck";
  features: string[];
  priceMenu: ServicePriceRow[];
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "Sparkles"
    | "Smartphone"
    | "Cpu"
    | "BadgeCheck"
    | "Headphones"
    | "TrendingUp"
    | "Layers";
}

export type PortfolioCategory =
  | "All"
  | "Websites"
  | "Branding"
  | "Social Media"
  | "Reels & Videos"
  | "Advertisements";

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  label: "Concept Project" | "Demo Project";
  description: string;
  image: string;
  deliverables: string[];
  industry: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconName: "Compass" | "Lightbulb" | "Code2" | "Rocket" | "LineChart";
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  popular?: boolean;
  features: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  label: string;
  rolePlaceholder: string;
  industryPlaceholder: string;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "website-development",
    number: "01",
    title: "Website Development",
    startingPrice: "From ₹3,999",
    description:
      "Websites for every stage of business, from a clean one-page site to a full e-commerce store and redesigns.",
    iconName: "Globe",
    features: [
      "One-Page & Business Websites",
      "5-Page & 8-Page Custom Sites",
      "E-Commerce Websites",
      "Website Redesigns",
      "Responsive mobile-first design",
    ],
    priceMenu: [
      { item: "One-Page Website", price: "₹3,999" },
      { item: "Basic Business Website", price: "₹6,999" },
      { item: "Professional Website (Up to 5 Pages)", price: "₹9,999" },
      { item: "Premium Website (Up to 8 Pages)", price: "₹14,999" },
      { item: "E-Commerce Website", price: "Starting at ₹24,999" },
      { item: "Website Redesign", price: "Starting at ₹4,999" },
    ],
  },
  {
    id: "social-media-management",
    number: "02",
    title: "Social Media & Digital Marketing",
    startingPrice: "From ₹999",
    description:
      "Profile setup, curated post packages, and monthly Instagram & Facebook management for consistent brand growth.",
    iconName: "Share2",
    features: [
      "Instagram & Facebook Setup",
      "8, 12, or 20 Post Packages",
      "Instagram Management",
      "Instagram + Facebook Management",
      "Captions, hashtags & calendars",
    ],
    priceMenu: [
      { item: "Instagram Profile Setup", price: "₹999" },
      { item: "Facebook Page Setup", price: "₹999" },
      { item: "8 Social Media Posts", price: "₹1,999" },
      { item: "12 Social Media Posts", price: "₹2,999" },
      { item: "20 Social Media Posts", price: "₹4,499" },
      { item: "Instagram Management", price: "₹3,999/month" },
      { item: "Instagram + Facebook Management", price: "₹4,999/month" },
    ],
  },
  {
    id: "reels-video-production",
    number: "03",
    title: "Reels & Video Editing",
    startingPrice: "From ₹399",
    description:
      "Scroll-stopping reel editing, bundled reel packages, and business promotional videos built for modern feeds.",
    iconName: "Film",
    features: [
      "Basic & Professional Reel Editing",
      "Promotional Reels",
      "5 & 10 Reels Packages",
      "Business Promotional Videos",
      "Motion graphics & pacing",
    ],
    priceMenu: [
      { item: "Basic Reel Editing", price: "₹399" },
      { item: "Professional Reel Editing", price: "₹699" },
      { item: "Promotional Reel", price: "₹999" },
      { item: "5 Reels Package", price: "₹2,999" },
      { item: "10 Reels Package", price: "₹5,499" },
      { item: "Business Promotional Video", price: "Starting at ₹1,999" },
    ],
  },
  {
    id: "meta-advertising",
    number: "04",
    title: "Meta Advertising",
    startingPrice: "From ₹999",
    description:
      "Ad account and campaign setup with monthly Basic, Growth, or Premium Meta ad management.",
    iconName: "Target",
    features: [
      "Ad Account & Campaign Setup",
      "Audience targeting & optimization",
      "Basic Ad Management",
      "Growth Ad Management",
      "Premium Ad Management",
    ],
    priceMenu: [
      { item: "Ad Account Setup", price: "₹999" },
      { item: "Campaign Setup", price: "₹1,499" },
      { item: "Basic Ad Management", price: "₹2,999/month" },
      { item: "Growth Ad Management", price: "₹4,999/month" },
      { item: "Premium Ad Management", price: "₹7,999/month" },
    ],
  },
  {
    id: "branding-graphic-design",
    number: "05",
    title: "Branding & Graphic Design",
    startingPrice: "From ₹399",
    description:
      "Logos, complete brand identity, business cards, posters, banners, flyers, brochures, and restaurant menus.",
    iconName: "Palette",
    features: [
      "Basic & Professional Logos",
      "Complete Brand Identity",
      "Business Cards, Posters & Banners",
      "Flyer / Brochure Design",
      "Menu Design",
    ],
    priceMenu: [
      { item: "Basic Logo Design", price: "₹999" },
      { item: "Professional Logo", price: "₹1,999" },
      { item: "Brand Identity", price: "Starting at ₹3,999" },
      { item: "Business Card Design", price: "₹499" },
      { item: "Poster Design", price: "₹399" },
      { item: "Banner Design", price: "₹499" },
      { item: "Flyer / Brochure Design", price: "₹799" },
      { item: "Menu Design", price: "Starting at ₹999" },
    ],
  },
  {
    id: "website-maintenance",
    number: "06",
    title: "Website Maintenance",
    startingPrice: "From ₹499/month",
    description:
      "Monthly website upkeep plans covering updates, bug fixes, content changes, and performance improvements.",
    iconName: "ShieldCheck",
    features: [
      "Basic Maintenance",
      "Standard Maintenance",
      "Premium Maintenance",
      "Updates & content changes",
      "Technical assistance",
    ],
    priceMenu: [
      { item: "Basic Maintenance", price: "₹499/month" },
      { item: "Standard Maintenance", price: "₹999/month" },
      { item: "Premium Maintenance", price: "₹1,999/month" },
    ],
  },
];

export const WHY_CHOOSE_ZORIQ: WhyChooseItem[] = [
  {
    id: "affordable",
    title: "Affordable Digital Solutions",
    description:
      "Structured packages crafted to give growing businesses premium agency quality without bloated retainers.",
    iconName: "Layers",
  },
  {
    id: "creative",
    title: "Creative Designs",
    description:
      "Original liquid glass aesthetics, crisp editorial typography, and tailored visuals built around your brand.",
    iconName: "Sparkles",
  },
  {
    id: "mobile-first",
    title: "Mobile-First Development",
    description:
      "Every layout, button, and interaction is engineered first for smartphones where your customers browse most.",
    iconName: "Smartphone",
  },
  {
    id: "modern-tech",
    title: "Modern Technology",
    description:
      "Built on fast, reliable modern web frameworks for crisp animations, clean SEO, and smooth performance.",
    iconName: "Cpu",
  },
  {
    id: "transparent-pricing",
    title: "Transparent Pricing",
    description:
      "Clear upfront service price menu and monthly packages in INR (₹) with zero hidden surprises.",
    iconName: "BadgeCheck",
  },
  {
    id: "dedicated-support",
    title: "Dedicated Support",
    description:
      "Direct communication and dependable post-launch assistance whenever your business needs updates.",
    iconName: "Headphones",
  },
  {
    id: "results-focused",
    title: "Results-Focused Marketing",
    description:
      "Campaigns, content, and websites aligned with real business goals—visibility, inquiries, and growth.",
    iconName: "TrendingUp",
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Websites",
  "Branding",
  "Social Media",
  "Reels & Videos",
  "Advertisements",
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "DISCOVER",
    description: "Understand the client's business, audience, and core goals.",
    iconName: "Compass",
  },
  {
    number: "02",
    title: "STRATEGIZE",
    description: "Plan the right digital architecture, content, and growth roadmap.",
    iconName: "Lightbulb",
  },
  {
    number: "03",
    title: "CREATE",
    description: "Design, develop, and produce high-craft digital assets.",
    iconName: "Code2",
  },
  {
    number: "04",
    title: "LAUNCH",
    description: "Publish, configure analytics, and promote the business live.",
    iconName: "Rocket",
  },
  {
    number: "05",
    title: "GROW",
    description: "Analyze performance, refine campaigns, and maintain momentum.",
    iconName: "LineChart",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "STARTER",
    price: "₹4,999",
    period: "per month",
    description:
      "Ready-made monthly foundation for businesses building consistent Instagram presence.",
    features: [
      "8 Social Media Posts",
      "2 Edited Reels",
      "Captions",
      "Content Calendar",
      "Instagram Management",
    ],
  },
  {
    id: "growth",
    name: "GROWTH",
    price: "₹7,999",
    period: "per month",
    description:
      "Designed for growing brands scaling across both Instagram and Facebook with reporting.",
    popular: true,
    features: [
      "12 Social Media Posts",
      "4 Edited Reels",
      "Instagram + Facebook Management",
      "Content Calendar",
      "Monthly Performance Report",
    ],
  },
  {
    id: "premium",
    name: "PREMIUM",
    price: "₹14,999",
    period: "per month",
    description:
      "Complete content, Meta Ads management, and website upkeep for ambitious brands.",
    features: [
      "15 Social Media Posts",
      "6 Edited Reels",
      "Instagram + Facebook Management",
      "Meta Ads Management (Up to 2 Campaigns)",
      "Basic Website Maintenance",
    ],
  },
];

export const PRICING_NOTES: string[] = [
  "All prices are in Indian Rupees (₹).",
  "Meta advertising budget is separate and paid directly by the client.",
  "Domain and hosting charges are additional unless specified.",
  "Final pricing may vary depending on project requirements.",
  "50% advance payment is required for website projects.",
  "Monthly packages are payable in advance.",
  "Two rounds of reasonable revisions are included.",
];

export const TESTIMONIALS_PLACEHOLDER: TestimonialItem[] = [
  {
    id: "placeholder-1",
    quote:
      "[Client Testimonial Placeholder] Space reserved for verified feedback from a ZORIQ web development & branding partner. Genuine client reviews will be published here upon project completion.",
    label: "Placeholder Testimonial • 01",
    rolePlaceholder: "Verified Client Name (Pending)",
    industryPlaceholder: "Hospitality / Restaurant Sector",
  },
  {
    id: "placeholder-2",
    quote:
      "[Client Testimonial Placeholder] Space reserved for verified feedback from a ZORIQ social media & Meta advertising client. No fabricated quotes or invented names are displayed.",
    label: "Placeholder Testimonial • 02",
    rolePlaceholder: "Verified Client Name (Pending)",
    industryPlaceholder: "Real Estate / Healthcare Sector",
  },
  {
    id: "placeholder-3",
    quote:
      "[Client Testimonial Placeholder] Space reserved for verified feedback from an international ZORIQ growth partner in India or Dubai. Real client stories will replace this placeholder.",
    label: "Placeholder Testimonial • 03",
    rolePlaceholder: "Verified Client Name (Pending)",
    industryPlaceholder: "Retail / Fitness Sector",
  },
];

export const CONTACT_INFO = {
  email:
    (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) ||
    "zoriq556@gmail.com",
  whatsappNumber:
    (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) || "",
  whatsappDisplay: "Coming soon",
  phoneDisplay: "Coming soon",
  locationDisplay: "Serving Clients Across India & Dubai",
  instagramHandle: "@zoriq7",
  instagramUrl: "https://instagram.com/zoriq7",
  facebookUrl: "https://facebook.com",
  brochurePdfPath: "/brochure/ZORIQ-Company-Brochure.pdf",
  priceMenuPdfPath: "/brochure/ZORIQ-Price-Menu.pdf",
};
