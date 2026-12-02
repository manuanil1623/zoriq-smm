import React from "react";
import { Instagram, Facebook, Mail, MessageCircle, Download } from "lucide-react";
import { ZoriqLogo } from "../components/ZoriqLogo";
import {
  CONTACT_INFO,
  NAV_LINKS,
  SERVICES,
  ServiceItem,
} from "../data/agencyData";
import { LegalDocType } from "../components/LegalModal";

interface FooterSectionProps {
  onOpenLegal: (doc: LegalDocType) => void;
  onViewServicePrices: (service: ServiceItem) => void;
  onOpenBrochure: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onOpenLegal,
  onViewServicePrices,
  onOpenBrochure,
}) => {
  return (
    <footer className="relative bg-midnight text-softwhite border-t border-white/10 overflow-hidden">
      {/* Subtle animated light accent */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-cyan/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[560px] h-[220px] rounded-full bg-electric/15 blur-[130px] pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <ZoriqLogo size="md" />
            <p className="mt-4 font-display text-sm font-semibold tracking-wider text-cyan uppercase">
              We Build. We Brand. We Grow.
            </p>
            <p className="mt-3 text-sm text-lightgrey/70 leading-relaxed max-w-xs">
              Modern digital growth agency crafting websites, brand identities,
              social content, and performance advertising for ambitious
              businesses.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onOpenBrochure}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 px-3.5 py-1.5 text-xs font-medium text-softwhite transition-colors"
              >
                Read Brochure
              </button>
              <a
                href={CONTACT_INFO.brochurePdfPath}
                download="ZORIQ-Company-Brochure.pdf"
                className="inline-flex items-center gap-1.5 rounded-full bg-electric/20 hover:bg-electric/30 border border-electric/40 px-3.5 py-1.5 text-xs font-medium text-cyan transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Download PDF
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-widest text-lightgrey/60 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-lightgrey/80 hover:text-cyan transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-lightgrey/60 mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => onViewServicePrices(s)}
                    className="text-left text-lightgrey/80 hover:text-cyan transition-colors"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-lightgrey/60 mb-4">
              Contact &amp; Social
            </h3>
            <ul className="space-y-3 text-sm text-lightgrey/80">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan shrink-0" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-cyan transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WhatsApp: {CONTACT_INFO.whatsappDisplay}</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ZORIQ on Instagram @zoriq7"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs text-lightgrey hover:text-cyan hover:border-cyan/40 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                {CONTACT_INFO.instagramHandle}
              </a>
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ZORIQ on Facebook"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-lightgrey hover:text-electric hover:border-electric/40 transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-lightgrey/60">
          <p>© 2026 ZORIQ. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal("privacy")}
              className="hover:text-softwhite transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal("terms")}
              className="hover:text-softwhite transition-colors"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
