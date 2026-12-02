import React from "react";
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
    <section className="sec text-white">
      <div className="bl max-w-2xl">
        <span className="tg">Why ZORIQ</span>
        <h2
          className="mt-[18px] mb-4 font-medium text-white"
          style={{ fontSize: "clamp(34px, 6.5vw, 62px)" }}
        >
          Why settle for ordinary?
        </h2>
        <p className="text-[16px] text-[var(--mut)] max-w-[42ch]">
          We combine precision engineering, modern aesthetics, and transparent
          execution so ambitious businesses can compete like industry leaders.
        </p>
      </div>

      <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[14px]">
        {WHY_CHOOSE_ZORIQ.map((item, idx) => {
          const Icon = iconMap[item.iconName];
          const isLast = idx === WHY_CHOOSE_ZORIQ.length - 1;
          return (
            <div
              key={item.id}
              className={`cd bl ${
                isLast ? "sm:col-span-2 lg:col-span-3 lg:max-w-md" : ""
              }`}
            >
              <div className="ic mb-4">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-[22px] font-medium text-white mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--mut)] leading-relaxed">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
