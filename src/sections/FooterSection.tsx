import React from "react";
import { Download } from "lucide-react";
import {
  CONTACT_INFO,
  NAV_LINKS,
  SERVICES,
  ServiceItem,
} from "../data/agencyData";
import { LegalDocType } from "../components/LegalModal";
import { SilkWaveBg } from "../components/SilkWaveBg";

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
    <footer
      className="relative overflow-hidden px-[22px] pt-[60px] pb-[34px]"
      style={{
        background: "linear-gradient(180deg, transparent, #2a0a0e 70%, #120305)",
      }}
    >
      <SilkWaveBg className="opacity-75" />

      <div className="relative z-10">
        <div className="word bl text-white">ZORIQ</div>

        <div className="flex gap-[18px] flex-wrap justify-center my-6 text-sm">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white no-underline hover:opacity-80 transition-opacity"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex gap-4 flex-wrap justify-center mb-6 text-xs text-white/75">
          {SERVICES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onViewServicePrices(s)}
              className="bg-transparent border-0 text-white/75 hover:text-white cursor-pointer text-xs"
            >
              {s.title}
            </button>
          ))}
        </div>

        <div className="flex gap-3 flex-wrap justify-center mb-6">
          <button
            type="button"
            onClick={onOpenBrochure}
            className="tg cursor-pointer hover:bg-white/15 transition-colors"
          >
            Read Brochure
          </button>
          <a
            href={CONTACT_INFO.brochurePdfPath}
            download="ZORIQ-Company-Brochure.pdf"
            className="tg inline-flex items-center gap-1.5 no-underline hover:bg-white/15 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Download PDF
          </a>
        </div>

        <div className="flex gap-[18px] flex-wrap justify-center mb-4 text-sm">
          <button
            type="button"
            onClick={() => onOpenLegal("terms")}
            className="bg-transparent border-0 text-white cursor-pointer text-sm hover:opacity-80"
          >
            Terms and Conditions
          </button>
          <button
            type="button"
            onClick={() => onOpenLegal("privacy")}
            className="bg-transparent border-0 text-white cursor-pointer text-sm hover:opacity-80"
          >
            Privacy Policy
          </button>
        </div>

        <p className="text-center text-[13px] text-[var(--mut)]">
          © 2026 ZORIQ. All Rights Reserved. &nbsp;·&nbsp; {CONTACT_INFO.email} &nbsp;·&nbsp; Instagram {CONTACT_INFO.instagramHandle} &nbsp;·&nbsp; WhatsApp: {CONTACT_INFO.whatsappDisplay}
        </p>
      </div>
    </footer>
  );
};
