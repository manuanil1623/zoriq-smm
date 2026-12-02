import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Smartphone,
  Cpu,
  BadgeCheck,
  Headphones,
  TrendingUp,
  Layers,
} from "lucide-react";
import { WHY_CHOOSE_ZORIQ, WhyChooseItem } from "../data/agencyData";

const iconMap: Record<
  WhyChooseItem["iconName"],
  React.FC<{ className?: string }>
> = {
  Sparkles,
  Smartphone,
  Cpu,
  BadgeCheck,
  Headphones,
  TrendingUp,
  Layers,
};

export const WhyZoriqSection: React.FC = () => {
  return (
    <section className="relative py-24 sm:py-32 bg-navy text-softwhite overflow-hidden">
      {/* Futuristic Ambient Lighting */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/4 w-[480px] h-[480px] rounded-full bg-electric/15 blur-[150px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 w-[460px] h-[460px] rounded-full bg-violet/15 blur-[150px] pointer-events-none"
      />

      {/* Subtle Floating Geometric Glass Accent */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="hidden lg:block absolute top-20 right-12 w-32 h-32 rounded-3xl liquid-glass-dark opacity-45 rotate-12 pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
            02 // THE ZORIQ ADVANTAGE
          </span>
          <h2
            className="mt-3 font-display font-bold text-softwhite leading-tight"
            style={{ fontSize: "clamp(2rem, 4.2vw, 3.25rem)" }}
          >
            WHY SETTLE FOR{" "}
            <span className="bg-gradient-to-r from-cyan to-violet bg-clip-text text-transparent">
              ORDINARY?
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-lightgrey/75 leading-relaxed">
            We combine precision engineering, modern aesthetics, and transparent
            execution so ambitious businesses can compete like industry leaders.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_CHOOSE_ZORIQ.map((item, idx) => {
            const Icon = iconMap[item.iconName];
            const isLast = idx === WHY_CHOOSE_ZORIQ.length - 1;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`rounded-3xl liquid-glass-dark glass-sheen p-6 sm:p-7 hover:border-cyan/40 transition-all duration-300 ${
                  isLast ? "sm:col-span-2 lg:col-span-3 lg:max-w-md" : ""
                }`}
              >
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-electric/25 to-violet/25 border border-white/15 flex items-center justify-center text-cyan mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-display font-bold text-softwhite">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-lightgrey/75 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
