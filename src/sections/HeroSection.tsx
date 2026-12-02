import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, FileText, Sparkles } from "lucide-react";
import { HeroScene3D } from "../components/HeroScene3D";

interface HeroSectionProps {
  onOpenBrochure: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBrochure }) => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-midnight text-softwhite"
    >
      {/* Liquid Glass Theme Background */}
      <HeroScene3D />

      <div className="relative z-10 mx-auto max-w-6xl w-full px-5 sm:px-8">
        <div className="max-w-3xl">
          {/* Availability Label */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 rounded-full liquid-glass-dark px-4 py-1.5 mb-7"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-cyan">
              BUILDING DIGITAL FUTURES
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold tracking-tight text-softwhite leading-[1.03]"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.75rem)" }}
          >
            YOUR BUSINESS.{" "}
            <span className="bg-gradient-to-r from-cyan via-electric to-violet bg-clip-text text-transparent">
              OUR DIGITAL MAGIC.
            </span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg md:text-xl text-lightgrey/85 max-w-2xl leading-relaxed"
          >
            We build powerful websites, create engaging content and run strategic
            digital campaigns that turn businesses into brands.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => scrollTo("services")}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-electric to-violet px-7 py-3.5 text-sm sm:text-base font-semibold text-softwhite shadow-glow-blue transition-all duration-300 hover:scale-[1.03] hover:shadow-glow-violet focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            >
              Explore Our Services
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 rounded-full liquid-glass-dark px-6 py-3.5 text-sm sm:text-base font-semibold text-softwhite hover:bg-white/15 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            >
              <Sparkles className="w-4 h-4 text-cyan" />
              Start Your Project
            </button>

            <button
              type="button"
              onClick={onOpenBrochure}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-midnight/60 backdrop-blur-md px-5 py-3.5 text-sm font-medium text-lightgrey hover:text-cyan hover:border-cyan/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            >
              <FileText className="w-4 h-4 text-cyan" />
              Brochure &amp; Prices
            </button>
          </motion.div>

          {/* Trust Statement */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-12 pt-6 border-t border-white/15 inline-flex items-center gap-3 text-xs sm:text-sm font-mono tracking-wide text-lightgrey/80"
          >
            <span className="h-[1px] w-8 bg-gradient-to-r from-cyan to-transparent" />
            Creative minds. Smart technology. Measurable growth.
          </motion.div>
        </div>
      </div>
    </section>
  );
};
