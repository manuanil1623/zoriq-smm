import React from "react";
import { PROCESS_STEPS } from "../data/agencyData";

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="sec text-white">
      <div className="bl max-w-2xl">
        <span className="tg">Process</span>
        <h2
          className="mt-[18px] mb-4 font-medium text-white"
          style={{ fontSize: "clamp(34px, 6.5vw, 62px)" }}
        >
          From vision to digital reality
        </h2>
        <p className="text-[16px] text-[var(--mut)] max-w-[42ch]">
          A simple five-step workflow, from first conversation to ongoing growth.
        </p>
      </div>

      <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[14px]">
        {PROCESS_STEPS.map((step) => (
          <div key={step.number} className="cd bl">
            <div className="ic mb-3.5">{step.number}</div>
            <h3 className="text-[22px] font-medium text-white mb-2">
              {step.title}
            </h3>
            <p className="text-sm text-[var(--mut)] leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
