import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowUpRight,
  Download,
  FileText,
  Globe,
  Share2,
  Film,
  Target,
  Palette,
  ShieldCheck,
} from "lucide-react";
import { CONTACT_INFO, ServiceItem } from "../data/agencyData";

interface ServicePriceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestQuote: (serviceTitle: string) => void;
  onOpenBrochure: () => void;
}

const iconMap: Record<ServiceItem["iconName"], React.FC<{ className?: string }>> = {
  Globe,
  Share2,
  Film,
  Target,
  Palette,
  ShieldCheck,
};

export const ServicePriceModal: React.FC<ServicePriceModalProps> = ({
  service,
  onClose,
  onRequestQuote,
  onOpenBrochure,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (service) {
      window.addEventListener("keydown", handleKey);
    }
    return () => window.removeEventListener("keydown", handleKey);
  }, [service, onClose]);

  const Icon = service ? iconMap[service.iconName] : Globe;

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-midnight/95 backdrop-blur-xl"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-price-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-3xl bg-navy/95 border border-white/20 shadow-glass glass-sheen p-6 sm:p-8 text-softwhite"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/15">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-electric/25 to-violet/25 border border-cyan/30 flex items-center justify-center text-cyan shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="inline-block font-mono text-[11px] uppercase tracking-widest text-cyan">
                    {service.number} // SERVICE PRICE MENU
                  </span>
                  <h3
                    id="service-price-modal-title"
                    className="text-xl sm:text-2xl font-display font-bold text-softwhite"
                  >
                    {service.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close price menu"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-4 text-sm text-lightgrey/80 leading-relaxed">
              {service.description}
            </p>

            {/* Price Table */}
            <div className="mt-6 rounded-2xl bg-midnight/60 border border-white/10 overflow-hidden divide-y divide-white/10">
              {service.priceMenu.map((row) => (
                <div
                  key={row.item}
                  className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5 hover:bg-white/5 transition-colors"
                >
                  <span className="text-sm font-medium text-softwhite">
                    {row.item}
                  </span>
                  <span className="font-mono text-sm font-bold text-cyan shrink-0">
                    {row.price}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs text-lightgrey/60">
              All prices in Indian Rupees (₹). Final pricing may vary depending
              on project requirements.
            </p>

            {/* Actions */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenBrochure();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-2 text-xs font-semibold text-softwhite transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-cyan" />
                  Read Full Brochure
                </button>
                <a
                  href={CONTACT_INFO.brochurePdfPath}
                  download="ZORIQ-Company-Brochure.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-2 text-xs font-semibold text-softwhite transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-cyan" />
                  Download PDF
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestQuote(service.title);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric to-violet px-5 py-2.5 text-xs sm:text-sm font-semibold text-softwhite shadow-glow-blue hover:scale-[1.02] transition-transform"
              >
                Get a Quote
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
