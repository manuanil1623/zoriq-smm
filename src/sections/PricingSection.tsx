import React from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, ArrowUpRight, Info } from "lucide-react";
import { PRICING_TIERS, PRICING_NOTES } from "../data/agencyData";

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSelectPlan,
}) => {
  return (
    <section
      id="pricing"
      className="relative py-24 sm:py-32 bg-icewhite text-ink overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute -top-24 right-1/4 w-[480px] h-[480px] rounded-full bg-electric/10 blur-[140px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/4 w-[420px] h-[420px] rounded-full bg-violet/10 blur-[140px] pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-electric font-bold">
            05 // TRANSPARENT INVESTMENT
          </span>
          <h2
            className="mt-3 font-display font-bold text-ink leading-tight"
            style={{ fontSize: "clamp(2rem, 4.2vw, 3.25rem)" }}
          >
            INVEST IN YOUR DIGITAL GROWTH.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ink/70">
            Clear starting packages designed for businesses ready to build,
            brand, and scale.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PRICING_TIERS.map((tier, idx) => {
            const isPopular = Boolean(tier.popular);
            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? "bg-navy text-softwhite border border-electric/50 shadow-glow-blue lg:-translate-y-3"
                    : "liquid-glass-light text-ink hover:shadow-xl"
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan via-electric to-violet px-4 py-1 text-xs font-mono font-bold uppercase tracking-wider text-softwhite shadow-glow-blue">
                    <Sparkles className="w-3.5 h-3.5" />
                    Most Popular
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <h3
                      className={`font-mono text-sm font-bold tracking-[0.18em] ${
                        isPopular ? "text-cyan" : "text-electric"
                      }`}
                    >
                      {tier.name}
                    </h3>
                  </div>

                  <div className="mt-5">
                    <span
                      className={`block text-xs font-mono uppercase tracking-wider ${
                        isPopular ? "text-lightgrey/70" : "text-ink/55"
                      }`}
                    >
                      {tier.period}
                    </span>
                    <div className="mt-1 font-display text-4xl sm:text-5xl font-bold tracking-tight">
                      {tier.price}
                    </div>
                  </div>

                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isPopular ? "text-lightgrey/80" : "text-ink/70"
                    }`}
                  >
                    {tier.description}
                  </p>

                  <ul
                    className={`mt-6 pt-6 border-t space-y-3 ${
                      isPopular ? "border-white/10" : "border-ink/10"
                    }`}
                  >
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isPopular ? "text-cyan" : "text-electric"
                          }`}
                        />
                        <span
                          className={
                            isPopular ? "text-softwhite/90" : "text-ink/85"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(`${tier.name} (${tier.price})`)}
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan ${
                    isPopular
                      ? "bg-gradient-to-r from-electric to-violet text-softwhite shadow-glow-blue hover:scale-[1.02]"
                      : "bg-ink text-softwhite hover:bg-electric"
                  }`}
                >
                  Get a Custom Quote
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Pricing Notes */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 rounded-2xl liquid-glass-light p-5 sm:p-6 max-w-4xl mx-auto"
        >
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-electric shrink-0 mt-0.5" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm text-ink/75">
              {PRICING_NOTES.map((note) => (
                <p key={note}>• {note}</p>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
