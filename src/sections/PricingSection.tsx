import React from "react";
import {
  Check,
  ArrowUpRight,
  Info,
  Download,
  BookOpen,
} from "lucide-react";
import { CONTACT_INFO, PRICING_NOTES, PRICING_TIERS } from "../data/agencyData";

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
  onOpenBrochure: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSelectPlan,
  onOpenBrochure,
}) => {
  return (
    <section id="pricing" className="sec text-white">
      <div className="bl max-w-2xl">
        <span className="tg">Pricing</span>
        <h2
          className="mt-[18px] mb-4 font-medium text-white"
          style={{ fontSize: "clamp(34px, 6.5vw, 62px)" }}
        >
          Invest in your digital growth
        </h2>
        <p className="text-[16px] text-[var(--mut)] max-w-[42ch]">
          Ready-made monthly packages, payable in advance — or explore our
          full itemized service menu in the ZORIQ brochure.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="mt-9 grid grid-cols-1 lg:grid-cols-3 gap-[14px] items-stretch">
        {PRICING_TIERS.map((tier) => {
          const isPopular = Boolean(tier.popular);
          return (
            <div
              key={tier.id}
              className={`cd pr bl flex flex-col justify-between ${
                isPopular ? "f" : ""
              }`}
            >
              <div>
                <span className="tg">{tier.name}</span>

                <div className="my-4">
                  <span className="block text-sm text-[var(--mut)]">
                    {tier.period}
                  </span>
                  <div className="text-[40px] tracking-[-0.04em] font-medium text-white leading-tight mt-1">
                    {tier.price}
                  </div>
                </div>

                <p className="text-sm text-[var(--mut)] leading-relaxed">
                  {tier.description}
                </p>

                <ul className="my-5 space-y-2.5 text-sm text-[#fff0e6]/85">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#ffb27a]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan(`${tier.name} (${tier.price}/month)`)}
                className="btn2 cursor-pointer"
              >
                Get a Custom Quote
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Brochure Reader & Download Banner */}
      <div className="cd bl mt-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <span className="tg">Company Brochure &amp; Price Menu</span>
          <h3 className="mt-3 text-[22px] font-medium text-white">
            Read or Download the Complete ZORIQ Brochure
          </h3>
          <p className="mt-1 text-sm text-[var(--mut)]">
            View our full 6-page company brochure and 1-page itemized service
            price menu in Indian Rupees (₹).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBrochure}
            className="pillb cursor-pointer border-0 !py-3 !px-5 text-sm"
          >
            <BookOpen className="w-4 h-4" />
            Read Brochure
          </button>
          <a
            href={CONTACT_INFO.brochurePdfPath}
            download="ZORIQ-Company-Brochure.pdf"
            className="btn2 !w-auto !py-3 !px-5 text-sm"
          >
            <Download className="w-4 h-4" />
            Download PDF
          </a>
        </div>
      </div>

      {/* Pricing Notes */}
      <div className="mt-[22px] text-[13px] text-[var(--mut)] max-w-[65ch] bl">
        <div className="flex items-start gap-2.5">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#ffb27a]" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
            {PRICING_NOTES.map((note) => (
              <p key={note}>• {note}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
