import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PortfolioCategory,
  PortfolioItem,
} from "../data/agencyData";
import restaurantImg from "../assets/portfolio/restaurant.jpg";
import realestateImg from "../assets/portfolio/realestate.jpg";
import fitnessImg from "../assets/portfolio/fitness.jpg";
import salonImg from "../assets/portfolio/salon.jpg";
import ecommerceImg from "../assets/portfolio/ecommerce.jpg";
import socialImg from "../assets/portfolio/social-campaign.jpg";

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioItem) => void;
}

const PORTFOLIO_PROJECTS: PortfolioItem[] = [
  {
    id: "restaurant-web",
    title: "Maison Fine Dining — Restaurant Website",
    category: "Websites",
    label: "Concept Project",
    industry: "Hospitality & Dining",
    description:
      "An atmospheric, mobile-first restaurant web experience with digital menu architecture and instant table reservation flow.",
    image: restaurantImg,
    deliverables: [
      "Custom UI/UX Design",
      "Responsive Web Development",
      "Reservation Flow",
      "Local SEO Structure",
    ],
  },
  {
    id: "realestate-campaign",
    title: "Aurelia Waterfront — Luxury Real Estate",
    category: "Advertisements",
    label: "Concept Project",
    industry: "Dubai Luxury Real Estate",
    description:
      "High-converting Meta lead generation campaign paired with an architectural landing page built for international property buyers.",
    image: realestateImg,
    deliverables: [
      "Meta Ads Funnel",
      "High-Converting Landing Page",
      "Audience Targeting",
      "Lead Capture Integration",
    ],
  },
  {
    id: "fitness-reels",
    title: "Kinetic Studio — Modern Fitness Brand",
    category: "Reels & Videos",
    label: "Demo Project",
    industry: "Gyms & Fitness Centres",
    description:
      "Dynamic vertical reels production and motion graphics identity engineered to drive studio memberships and trial bookings.",
    image: fitnessImg,
    deliverables: [
      "Promotional Reels",
      "Motion Graphics",
      "Mobile App UI Concept",
      "Video Editing",
    ],
  },
  {
    id: "salon-branding",
    title: "Velour Atelier — Beauty Salon Branding",
    category: "Branding",
    label: "Concept Project",
    industry: "Beauty & Skincare",
    description:
      "Refined logo system, frosted-glass packaging direction, and cohesive visual guidelines for a modern luxury salon.",
    image: salonImg,
    deliverables: [
      "Logo & Monogram",
      "Color & Typography System",
      "Packaging Visuals",
      "Promotional Posters",
    ],
  },
  {
    id: "ecommerce-store",
    title: "Studio Mono — E-Commerce Storefront",
    category: "Websites",
    label: "Demo Project",
    industry: "Retail & Consumer Tech",
    description:
      "Clean, speed-optimized e-commerce storefront featuring modular product cards, streamlined filtering, and frictionless checkout.",
    image: ecommerceImg,
    deliverables: [
      "E-Commerce Architecture",
      "Product Showcase UI",
      "Mobile Checkout Flow",
      "Performance Optimization",
    ],
  },
  {
    id: "social-campaign",
    title: "Pulse Launch — Social Media Campaign",
    category: "Social Media",
    label: "Demo Project",
    industry: "Startups & Lifestyle",
    description:
      "30-day multi-format Instagram and Facebook content calendar with cohesive carousel templates, captions, and launch visuals.",
    image: socialImg,
    deliverables: [
      "Content Calendar",
      "Instagram & Facebook Posts",
      "Carousel Templates",
      "Hashtag & Caption Strategy",
    ],
  },
];

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="portfolio"
      className="relative py-24 sm:py-32 bg-navy text-softwhite overflow-hidden border-t border-white/5"
    >
      <div
        aria-hidden="true"
        className="absolute top-20 left-0 w-96 h-96 rounded-full bg-electric/10 blur-[130px] pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan font-bold">
              03 // OUR DIGITAL UNIVERSE
            </span>
            <h2
              className="mt-3 font-display font-bold text-softwhite leading-tight"
              style={{ fontSize: "clamp(2rem, 4.2vw, 3.25rem)" }}
            >
              SELECTED WORK.{" "}
              <span className="bg-gradient-to-r from-cyan via-electric to-violet bg-clip-text text-transparent">
                CREATIVE IMPACT.
              </span>
            </h2>
          </div>
          <p className="text-sm text-lightgrey/70 max-w-sm">
            Concept and demo showcases illustrating ZORIQ&apos;s design,
            development, and campaign standards across industries.
          </p>
        </motion.div>

        {/* Functional Category Filters */}
        <div
          className="mt-10 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter portfolio projects by category"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan ${
                  isSelected
                    ? "bg-gradient-to-r from-electric to-violet text-softwhite shadow-glow-blue"
                    : "bg-white/5 text-lightgrey/80 border border-white/10 hover:bg-white/10 hover:text-softwhite"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="group rounded-3xl liquid-glass-dark overflow-hidden flex flex-col justify-between hover:border-electric/40 transition-all duration-300"
              >
                <div>
                  <div className="relative h-56 overflow-hidden bg-midnight">
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.label}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-transparent to-transparent" />

                    {/* Glass Overlay Labels */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-midnight/75 backdrop-blur-md border border-white/20 text-softwhite">
                        {project.category}
                      </span>
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-electric/90 text-softwhite">
                        {project.label}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-cyan font-bold">
                      {project.industry}
                    </p>
                    <h3 className="mt-1.5 text-lg font-display font-bold text-softwhite">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-lightgrey/75 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-electric text-softwhite px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                  >
                    <Eye className="w-4 h-4" />
                    View Project
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
