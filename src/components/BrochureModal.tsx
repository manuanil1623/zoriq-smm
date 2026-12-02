import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, ExternalLink, FileText, BookOpen } from "lucide-react";
import {
  CONTACT_INFO,
  PRICING_NOTES,
  PRICING_TIERS,
  SERVICES,
} from "../data/agencyData";

interface BrochureModalProps {
  open: boolean;
  onClose: () => void;
  onRequestQuote: () => void;
}

type BrochureTab = "interactive" | "brochure-pdf" | "menu-pdf";

export const BrochureModal: React.FC<BrochureModalProps> = ({
  open,
  onClose,
  onRequestQuote,
}) => {
  const [activeTab, setActiveTab] = useState<BrochureTab>("interactive");

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      window.addEventListener("keydown", handleKey);
    }
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-midnight/95 backdrop-blur-xl"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="brochure-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[90vh] flex flex-col rounded-3xl bg-navy/95 border border-white/20 shadow-glass text-softwhite overflow-hidden"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-white/15 bg-midnight/60">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-cyan">
                  ZORIQ OFFICIAL BROCHURE &amp; PRICE MENU
                </span>
                <h3
                  id="brochure-modal-title"
                  className="text-lg sm:text-xl font-display font-bold text-softwhite"
                >
                  Company Brochure &amp; Service Price Menu
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={CONTACT_INFO.brochurePdfPath}
                  download="ZORIQ-Company-Brochure.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-electric to-violet px-4 py-2 text-xs font-semibold text-softwhite shadow-glow-blue hover:scale-[1.02] transition-transform"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Brochure
                </a>
                <a
                  href={CONTACT_INFO.priceMenuPdfPath}
                  download="ZORIQ-Price-Menu.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 px-3.5 py-2 text-xs font-semibold text-softwhite transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-cyan" />
                  Price Menu PDF
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close brochure reader"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap items-center gap-2 px-5 sm:px-7 py-3 border-b border-white/10 bg-navy/60">
              <button
                type="button"
                onClick={() => setActiveTab("interactive")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  activeTab === "interactive"
                    ? "bg-electric text-softwhite"
                    : "bg-white/5 text-lightgrey/80 hover:bg-white/10"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Interactive Reader
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("brochure-pdf")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  activeTab === "brochure-pdf"
                    ? "bg-electric text-softwhite"
                    : "bg-white/5 text-lightgrey/80 hover:bg-white/10"
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                6-Page Brochure (PDF)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("menu-pdf")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  activeTab === "menu-pdf"
                    ? "bg-electric text-softwhite"
                    : "bg-white/5 text-lightgrey/80 hover:bg-white/10"
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                1-Page Price Menu (PDF)
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              {activeTab === "interactive" && (
                <div className="space-y-8">
                  {/* Cover Banner */}
                  <div className="rounded-2xl bg-gradient-to-br from-navy via-midnight to-charcoal border border-white/15 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
                        ZORIQ // WE BUILD. WE BRAND. WE GROW.
                      </p>
                      <h4 className="mt-2 text-2xl font-display font-bold text-softwhite">
                        Digital Solutions for Growing Businesses
                      </h4>
                      <p className="mt-1 text-xs font-mono text-lightgrey/70">
                        {CONTACT_INFO.email} &nbsp;|&nbsp; Instagram{" "}
                        {CONTACT_INFO.instagramHandle} &nbsp;|&nbsp; All prices
                        in Indian Rupees (₹)
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onRequestQuote();
                      }}
                      className="shrink-0 rounded-full bg-gradient-to-r from-electric to-violet px-5 py-2.5 text-xs font-semibold text-softwhite shadow-glow-blue"
                    >
                      Get a Free Consultation
                    </button>
                  </div>

                  {/* Full Service Price Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {SERVICES.map((service) => (
                      <div
                        key={service.id}
                        className="rounded-2xl bg-white/5 border border-white/10 p-5"
                      >
                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                          <h5 className="font-display font-bold text-sm uppercase tracking-wider text-cyan">
                            {service.title}
                          </h5>
                          <span className="font-mono text-xs text-lightgrey/60">
                            {service.startingPrice}
                          </span>
                        </div>
                        <div className="space-y-2">
                          {service.priceMenu.map((row) => (
                            <div
                              key={row.item}
                              className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                            >
                              <span className="text-lightgrey/90">
                                {row.item}
                              </span>
                              <span className="font-mono font-bold text-softwhite shrink-0">
                                {row.price}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Monthly Packages Summary */}
                  <div>
                    <h5 className="font-mono text-xs uppercase tracking-widest text-cyan mb-4">
                      Monthly Growth Plans (Payable in Advance)
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {PRICING_TIERS.map((tier) => (
                        <div
                          key={tier.id}
                          className="rounded-2xl bg-white/5 border border-white/10 p-5"
                        >
                          <div className="flex items-baseline justify-between">
                            <span className="font-mono text-xs font-bold tracking-widest text-cyan">
                              {tier.name}
                            </span>
                            <span className="font-display text-xl font-bold text-softwhite">
                              {tier.price}
                              <span className="text-xs font-normal text-lightgrey/60">
                                /mo
                              </span>
                            </span>
                          </div>
                          <ul className="mt-3 space-y-1.5 text-xs text-lightgrey/80">
                            {tier.features.map((f) => (
                              <li key={f}>• {f}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
                    <h5 className="font-mono text-xs uppercase tracking-widest text-cyan mb-2.5">
                      Important Notes
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-lightgrey/80">
                      {PRICING_NOTES.map((note) => (
                        <p key={note}>• {note}</p>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "brochure-pdf" && (
                <div className="h-full flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs text-lightgrey/75">
                    <span>Viewing 6-Page ZORIQ Company Brochure (PDF)</span>
                    <a
                      href={CONTACT_INFO.brochurePdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-cyan hover:underline"
                    >
                      Open in new tab <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <iframe
                    src={CONTACT_INFO.brochurePdfPath}
                    title="ZORIQ Company Brochure PDF"
                    className="w-full flex-1 min-h-[500px] rounded-2xl border border-white/15 bg-white"
                  />
                </div>
              )}

              {activeTab === "menu-pdf" && (
                <div className="h-full flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs text-lightgrey/75">
                    <span>Viewing 1-Page ZORIQ Service Price Menu (PDF)</span>
                    <a
                      href={CONTACT_INFO.priceMenuPdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-cyan hover:underline"
                    >
                      Open in new tab <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <iframe
                    src={CONTACT_INFO.priceMenuPdfPath}
                    title="ZORIQ Service Price Menu PDF"
                    className="w-full flex-1 min-h-[500px] rounded-2xl border border-white/15 bg-white"
                  />
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
