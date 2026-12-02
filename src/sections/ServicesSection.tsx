import React from "react";
import { motion } from "framer-motion";
import {
  Globe,
  Share2,
  Film,
  Target,
  Palette,
  ShieldCheck,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { SERVICES, ServiceItem } from "../data/agencyData";
import { TiltGlassCard } from "../components/TiltGlassCard";

interface ServicesSectionProps {
  onViewPrices: (service: ServiceItem) => void;
}

const iconMap: Record<ServiceItem["iconName"], React.FC<{ className?: string }>> = {
  Globe,
  Share2,
  Film,
  Target,
  Palette,
  ShieldCheck,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onViewPrices,
}) => {
  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 bg-navy text-softwhite overflow-hidden border-t border-white/5"
    >
      {/* Soft atmospheric light orbs */}
      <div
        aria-hidden="true"
        className="absolute top-12 right-0 w-96 h-96 rounded-full bg-electric/10 blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-12 left-0 w-96 h-96 rounded-full bg-violet/10 blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan font-bold">
            01 // OUR CAPABILITIES
          </span>
          <h2
            className="mt-3 font-display font-bold text-softwhite leading-tight"
            style={{ fontSize: "clamp(2rem, 4.2vw, 3.25rem)" }}
          >
            WHAT WE CREATE
          </h2>
          <p className="mt-4 text-base sm:text-lg text-lightgrey/75 leading-relaxed">
            Everything your business needs to build a powerful digital presence.
          </p>
        </motion.div>

        {/* 6 Service Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.iconName];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
              >
                <TiltGlassCard className="h-full">
                  <div className="group h-full rounded-3xl liquid-glass-dark glass-sheen p-7 flex flex-col justify-between transition-all duration-300 hover:border-electric/45">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-electric/20 to-cyan/15 border border-electric/30 flex items-center justify-center text-cyan group-hover:scale-110 transition-transform duration-300">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="px-3 py-1 rounded-full bg-electric/15 border border-electric/30 text-cyan font-mono text-xs font-bold">
                          {service.startingPrice}
                        </span>
                      </div>

                      <h3 className="text-xl font-display font-bold text-softwhite">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-lightgrey/75 leading-relaxed">
                        {service.description}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
                        {service.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-sm text-lightgrey/85"
                          >
                            <Check className="w-4 h-4 text-cyan shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onViewPrices(service)}
                      className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:text-electric transition-colors group/btn focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan rounded-lg"
                    >
                      View Prices
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>
                  </div>
                </TiltGlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
