import React, { useState } from "react";
import { TESTIMONIALS_PLACEHOLDER } from "../data/agencyData";

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((i) =>
      i === 0 ? TESTIMONIALS_PLACEHOLDER.length - 1 : i - 1
    );
  };

  const next = () => {
    setActiveIndex((i) =>
      i === TESTIMONIALS_PLACEHOLDER.length - 1 ? 0 : i + 1
    );
  };

  const current = TESTIMONIALS_PLACEHOLDER[activeIndex];

  return (
    <section id="testimonials" className="sec text-white">
      <div className="bl max-w-2xl">
        <span className="tg">Testimonials</span>
        <h2
          className="mt-[18px] mb-4 font-medium text-white"
          style={{ fontSize: "clamp(34px, 6.5vw, 62px)" }}
        >
          Trust built through great work
        </h2>
        <p className="text-[15px] text-[var(--mut)]">
          Verified client testimonials will appear here as projects conclude.
        </p>
      </div>

      <div className="mt-[34px] bl">
        <div className="cd !p-8">
          <span className="tg mb-4">{current.label}</span>
          <q className="block text-[20px] tracking-[-0.02em] leading-[1.4] text-white">
            {current.quote}
          </q>
          <p className="mt-5 text-sm text-[var(--mut)]">
            {current.rolePlaceholder} · {current.industryPlaceholder}
          </p>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-[46px] h-[46px] rounded-full border border-[var(--ln)] bg-white/5 text-white text-lg cursor-pointer hover:bg-white/10 transition-colors"
            >
              ←
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-[46px] h-[46px] rounded-full border border-[var(--ln)] bg-white/5 text-white text-lg cursor-pointer hover:bg-white/10 transition-colors"
            >
              →
            </button>
          </div>

          <div className="flex items-center gap-2">
            {TESTIMONIALS_PLACEHOLDER.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View testimonial ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer border-0 ${
                  idx === activeIndex ? "w-8 bg-white" : "w-2 bg-white/25"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
