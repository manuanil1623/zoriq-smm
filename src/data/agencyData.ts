export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName:
    | "Globe"
    | "Share2"
    | "Film"
    | "Target"
    | "Palette"
    | "ShieldCheck";
  features: string[];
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
    description:
      "Fast, responsive, conversion-focused websites engineered with modern technology and refined visual craft.",
    iconName: "Globe",
    features: [
      "Business websites",
      "Landing pages",
      "Portfolio websites",
      "Restaurant websites",
      "E-commerce websites",
      "Responsive mobile-first design",
    ],
  },
  {
    id: "social-media-management",
    number: "02",
    title: "Social Media Management",
    description:
      "Consistent, on-brand social presence that builds community trust and keeps your business top of mind.",
    iconName: "Share2",
    features: [
      "Instagram management",
      "Facebook management",
      "Content calendars",
      "Post creation",
      "Captions and hashtags",
      "Brand consistency",
    ],
  },
  {
    id: "reels-video-production",
    number: "03",
    title: "Reels & Video Production",
    description:
      "Scroll-stopping vertical reels, product showcases, and motion graphics designed for modern attention spans.",
    iconName: "Film",
    features: [
      "Promotional reels",
      "Product videos",
      "Business promotional videos",
      "Video editing",
      "Motion graphics",
    ],
  },
  {
    id: "meta-advertising",
    number: "04",
    title: "Meta Advertising",
    description:
      "Precision-targeted Facebook and Instagram ad campaigns structured for measurable reach, leads, and growth.",
    iconName: "Target",
    features: [
      "Facebook advertisements",
      "Instagram advertisements",
      "Campaign setup",
      "Audience targeting",
      "Campaign optimization",
      "Performance reporting",
    ],
  },
  {
    id: "branding-graphic-design",
    number: "05",
    title: "Branding & Graphic Design",
    description:
      "Distinctive visual identities, logos, and campaign creatives that elevate how customers perceive your brand.",
    iconName: "Palette",
    features: [
      "Logo design",
      "Brand identity",
      "Posters",
      "Banners",
      "Promotional creatives",
    ],
  },
  {
    id: "website-maintenance",
    number: "06",
    title: "Website Maintenance & Support",
    description:
      "Reliable ongoing care, updates, and performance tuning so your digital storefront stays fast and secure.",
    iconName: "ShieldCheck",
    features: [
      "Website updates",
      "Bug fixes",
      "Content changes",
      "Performance improvements",
      "Technical assistance",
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
      "Clear starting tiers and itemized custom quotes with zero hidden surprises or confusing jargon.",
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
    period: "Starting at",
    description:
      "Ideal for businesses launching a clean, mobile-first digital presence.",
    features: [
      "Basic website or agreed starter deliverables",
      "Responsive design",
      "Basic SEO setup",
      "WhatsApp integration",
      "Basic support",
    ],
  },
  {
    id: "growth",
    name: "GROWTH",
    price: "₹9,999",
    period: "Starting at / month",
    description:
      "Designed for brands ready to build consistent visibility and run targeted Meta campaigns.",
    popular: true,
    features: [
      "Social media management",
      "12 posts",
      "4 reels",
      "Meta Ads campaign management",
      "Monthly performance report",
    ],
  },
  {
    id: "premium",
    name: "PREMIUM",
    price: "₹14,999",
    period: "Starting at / month",
    description:
      "Complete creative, social, advertising, and website care for ambitious scaling brands.",
    features: [
      "15 social media posts",
      "6 reels",
      "Meta Ads management",
      "Social media management",
      "Website maintenance",
      "Monthly performance report",
    ],
  },
];

export const PRICING_NOTES: string[] = [
  "Prices are indicative starting prices.",
  "Final quotes depend on specific project requirements and scope.",
  "Domain, paid hosting, advertising spend, and additional production costs are extra unless specified.",
  "Website development and monthly marketing are separate services.",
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
    "hello@zoriq-placeholder.example",
  whatsappNumber:
    (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) || "",
  phoneDisplay: "+91 00000 00000 (Placeholder)",
  locationDisplay: "Serving Clients Across India & Dubai",
  instagramUrl: "https://instagram.com",
  facebookUrl: "https://facebook.com",
};
