import React from "react";
import { motion } from "framer-motion";
import { Compass, Lightbulb, Code2, Rocket, LineChart } from "lucide-react";
import { PROCESS_STEPS, ProcessStep } from "../data/agencyData";

const iconMap: Record<
  ProcessStep["iconName"],
  React.FC<{ className?: string }>
> = {
  Compass,
  Lightbulb,
  Code2,
  Rocket,
  LineChart,
};

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="process"
      className="relative py-24 sm:py-32 bg-midnight text-softwhite overflow-hidden"
    >
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[340px] rounded-full bg-electric/15 blur-[150px] pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
            04 // HOW WE WORK
          </span>
          <h2
            className="mt-3 font-display font-bold text-softwhite leading-tight"
            style={{ fontSize: "clamp(2rem, 4.2vw, 3.25rem)" }}
          >
            FROM VISION TO{" "}
            <span className="bg-gradient-to-r from-cyan via-electric to-violet bg-clip-text text-transparent">
              DIGITAL REALITY.
            </span>
          </h2>
        </motion.div>

        {/* Desktop Horizontal Timeline / Mobile Vertical Timeline */}
        <div className="relative mt-16">
          {/* Connecting Line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[8%] right-[8%] h-[2px] bg-gradient-to-r from-cyan/20 via-electric/60 to-violet/20"
          />

          {/* Connecting Line (Mobile) */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-6 bottom-6 left-6 w-[2px] bg-gradient-to-b from-cyan/40 via-electric/60 to-violet/40"
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = iconMap[step.iconName];
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: index * 0.09 }}
                  className="relative pl-14 lg:pl-0"
                >
                  {/* Node Circle */}
                  <div className="lg:mx-auto absolute left-0 top-3 lg:relative lg:left-auto lg:top-auto w-12 h-12 rounded-2xl liquid-glass-dark border border-cyan/40 flex items-center justify-center text-cyan shadow-glow-blue mb-5 z-10">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Step Glass Card */}
                  <div className="rounded-3xl liquid-glass-dark glass-sheen p-6 lg:text-center h-full hover:border-cyan/35 transition-colors">
                    <span className="font-mono text-xs font-bold tracking-widest text-cyan">
                      {step.number}
                    </span>
                    <h3 className="mt-1.5 text-lg font-display font-bold tracking-wide text-softwhite">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-lightgrey/75 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
