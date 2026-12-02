import React from "react";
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
      className="sec text-white"
    >
        {/* Section Header */}
        <div className="bl max-w-2xl">
          <span className="tg">Services</span>
          <h2
            className="mt-[18px] mb-4 font-medium text-white"
            style={{ fontSize: "clamp(34px, 6.5vw, 62px)" }}
          >
            What we create
          </h2>
          <p className="text-[16px] text-[var(--mut)] max-w-[42ch]">
            Everything your business needs to build a powerful digital presence.
          </p>
        </div>

        {/* 6 Service Cards */}
        <div className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[14px]">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.iconName];
            return (
              <div key={service.id} className="bl">
                <TiltGlassCard className="h-full">
                  <div className="cd h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="ic">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="tg">{service.startingPrice}</span>
                      </div>

                      <h3 className="text-[22px] font-medium text-white mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[var(--mut)] leading-relaxed">
                        {service.description}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-[var(--ln)] pt-4">
                        {service.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-sm text-[#fff0e6]/85"
                          >
                            <Check className="w-4 h-4 text-[#ffb27a] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onViewPrices(service)}
                      className="btn2 mt-6 cursor-pointer"
                    >
                      View Prices
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </TiltGlassCard>
              </div>
            );
          })}
        </div>
    </section>
  );
};
