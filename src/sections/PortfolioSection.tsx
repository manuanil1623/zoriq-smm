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
    <section id="portfolio" className="sec text-white">
      <div className="bl flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="tg">Projects</span>
          <h2
            className="mt-[18px] mb-4 font-medium text-white"
            style={{ fontSize: "clamp(34px, 6.5vw, 62px)" }}
          >
            Selected work. Creative impact.
          </h2>
        </div>
        <p className="text-[16px] text-[var(--mut)] max-w-[40ch]">
          Concept and demo showcases illustrating ZORIQ&apos;s design,
          development, and campaign standards across industries.
        </p>
      </div>

      {/* Functional Category Filters */}
      <div
        className="mt-8 flex flex-wrap items-center gap-2 bl"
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
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "bg-white text-[#111]"
                  : "bg-white/5 text-white/75 border border-[var(--ln)] hover:bg-white/10 hover:text-white"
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
        className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[14px]"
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
              className="group cd !p-0 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-[#050203]">
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.label}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0809] via-transparent to-transparent" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="tg">{project.category}</span>
                    <span className="tg">{project.label}</span>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-xs text-[var(--mut)]">{project.industry}</p>
                  <h3 className="mt-1.5 text-[20px] font-medium text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--mut)] leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="btn2 !py-2.5 text-xs sm:text-sm cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  View Project
                </button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
