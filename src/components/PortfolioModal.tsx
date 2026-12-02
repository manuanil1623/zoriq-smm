import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Layers } from "lucide-react";
import { PortfolioItem } from "../data/agencyData";

interface PortfolioModalProps {
  project: PortfolioItem | null;
  onClose: () => void;
  onStartSimilar: (serviceTitle: string) => void;
}

export const PortfolioModal: React.FC<PortfolioModalProps> = ({
  project,
  onClose,
  onStartSimilar,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      window.addEventListener("keydown", handleKey);
    }
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-midnight/95 backdrop-blur-xl"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl liquid-glass-dark text-softwhite"
          >
            <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-t-3xl">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/20 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-midnight/70 backdrop-blur-md border border-white/20 text-softwhite flex items-center justify-center hover:bg-midnight transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-electric/90 text-softwhite">
                  {project.category}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-midnight/80 border border-white/20 text-cyan">
                  {project.label}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-mono uppercase tracking-widest text-cyan mb-1">
                {project.industry}
              </p>
              <h3
                id="portfolio-modal-title"
                className="text-2xl sm:text-3xl font-display font-bold text-softwhite"
              >
                {project.title}
              </h3>
              <p className="mt-3 text-lightgrey/85 leading-relaxed">
                {project.description}
              </p>

              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="text-xs font-mono uppercase tracking-wider text-lightgrey/70 flex items-center gap-2 mb-3">
                  <Layers className="w-3.5 h-3.5 text-cyan" />
                  Concept Scope &amp; Deliverables
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.deliverables.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-softwhite"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-lightgrey/60">
                  Note: {project.label} created by ZORIQ to demonstrate design &amp; digital capability.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartSimilar(
                      project.category === "Websites"
                        ? "Website Development"
                        : project.category === "Branding"
                        ? "Branding & Graphic Design"
                        : project.category === "Social Media"
                        ? "Social Media Management"
                        : project.category === "Reels & Videos"
                        ? "Reels & Video Production"
                        : "Meta Advertising"
                    );
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric to-violet px-5 py-2.5 text-sm font-semibold text-softwhite shadow-glow-blue hover:scale-[1.02] transition-transform"
                >
                  Request a Similar Project
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
