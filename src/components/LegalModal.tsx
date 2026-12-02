import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export type LegalDocType = "privacy" | "terms" | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ docType, onClose }) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (docType) {
      window.addEventListener("keydown", handleKey);
    }
    return () => window.removeEventListener("keydown", handleKey);
  }, [docType, onClose]);

  return (
    <AnimatePresence>
      {docType && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-midnight/95 backdrop-blur-xl"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[82vh] overflow-y-auto rounded-3xl liquid-glass-dark p-6 sm:p-8 text-softwhite"
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/15">
              <h3 id="legal-modal-title" className="text-xl sm:text-2xl font-display font-bold">
                {docType === "privacy" ? "Privacy Policy" : "Terms & Conditions"}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {docType === "privacy" ? (
              <div className="mt-5 space-y-4 text-sm text-lightgrey/85 leading-relaxed">
                <p>
                  <strong className="text-softwhite">ZORIQ</strong> respects your privacy.
                  Information submitted through our project inquiry form (such as your name,
                  business name, email address, phone number, and project brief) is used solely to
                  respond to your inquiry and prepare project proposals.
                </p>
                <p>
                  We do not sell, rent, or trade your personal or business contact details to third
                  parties. Form submissions are transmitted over encrypted HTTPS connections.
                </p>
                <p>
                  You may request deletion or update of your submitted inquiry information at any
                  time by contacting us through our official contact channels.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4 text-sm text-lightgrey/85 leading-relaxed">
                <p>
                  All starting prices listed on the <strong className="text-softwhite">ZORIQ</strong>{" "}
                  website are indicative starting estimates. Final project pricing, timelines, and
                  deliverables are confirmed in a written proposal based on your specific business
                  requirements.
                </p>
                <p>
                  Domain registration, paid web hosting, third-party software licenses, paid
                  advertising spend (Meta Ads), and specialized on-site production costs are billed
                  separately unless explicitly included in a written agreement.
                </p>
                <p>
                  Website development and monthly social media / marketing retainers are separate
                  services. Concept and demo projects showcased in our portfolio represent creative
                  capabilities and illustrative layouts.
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
