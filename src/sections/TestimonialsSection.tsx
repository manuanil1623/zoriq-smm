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
      className="relative py-24 sm:py-32 bg-softwhite text-ink overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[300px] rounded-full bg-electric/10 blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-electric font-bold">
            07 // CLIENT VOICES
          </span>
          <h2
            className="mt-3 font-display font-bold text-ink leading-tight"
            style={{ fontSize: "clamp(2rem, 4.2vw, 3.25rem)" }}
          >
            TRUST BUILT THROUGH GREAT WORK.
          </h2>
          <p className="mt-3 text-sm text-ink/60 font-mono">
            Verified client testimonials will appear here as projects conclude.
          </p>
        </motion.div>

        {/* Slider Card */}
        <div className="mt-12 relative">
          <div className="rounded-3xl liquid-glass-light glass-sheen p-8 sm:p-12 min-h-[260px] flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-electric/15 to-violet/15 border border-electric/20 flex items-center justify-center text-electric">
                <Quote className="w-5 h-5" />
              </div>
              <span className="px-3 py-1 rounded-full bg-ink/5 border border-ink/10 font-mono text-[11px] uppercase tracking-wider text-ink/65">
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
                <p className="text-lg sm:text-xl font-medium text-ink/85 leading-relaxed">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <div className="mt-7 pt-5 border-t border-ink/10 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-display font-bold text-ink">
                      {current.rolePlaceholder}
                    </p>
                    <p className="text-xs font-mono text-ink/55">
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
                      : "w-2 bg-ink/20 hover:bg-ink/40"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full liquid-glass-light border border-ink/15 flex items-center justify-center text-ink hover:bg-ink hover:text-softwhite transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full liquid-glass-light border border-ink/15 flex items-center justify-center text-ink hover:bg-ink hover:text-softwhite transition-colors"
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
