import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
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
    <section
      id="testimonials"
      className="relative py-24 sm:py-32 bg-midnight text-softwhite overflow-hidden border-t border-white/5"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[300px] rounded-full bg-electric/10 blur-[130px] pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan font-bold">
            07 // CLIENT VOICES
          </span>
          <h2
            className="mt-3 font-display font-bold text-softwhite leading-tight"
            style={{ fontSize: "clamp(2rem, 4.2vw, 3.25rem)" }}
          >
            TRUST BUILT THROUGH GREAT WORK.
          </h2>
          <p className="mt-3 text-sm text-lightgrey/65 font-mono">
            Verified client testimonials will appear here as projects conclude.
          </p>
        </motion.div>

        {/* Slider Card */}
        <div className="mt-12 relative">
          <div className="rounded-3xl liquid-glass-dark glass-sheen p-8 sm:p-12 min-h-[260px] flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-electric/20 to-cyan/15 border border-electric/30 flex items-center justify-center text-cyan">
                <Quote className="w-5 h-5" />
              </div>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[11px] uppercase tracking-wider text-lightgrey/75">
                {current.label}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-lg sm:text-xl font-medium text-softwhite/90 leading-relaxed">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-display font-bold text-softwhite">
                      {current.rolePlaceholder}
                    </p>
                    <p className="text-xs font-mono text-lightgrey/60">
                      {current.industryPlaceholder}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {TESTIMONIALS_PLACEHOLDER.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View testimonial ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-8 bg-electric"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full liquid-glass-dark border border-white/15 flex items-center justify-center text-softwhite hover:bg-electric transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full liquid-glass-dark border border-white/15 flex items-center justify-center text-softwhite hover:bg-electric transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
