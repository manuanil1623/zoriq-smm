import React from "react";
import { SilkWaveBg } from "../components/SilkWaveBg";

interface HeroSectionProps {
  onOpenBrochure: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBrochure }) => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] overflow-hidden text-center px-[22px] pt-[150px] pb-16 flex flex-col items-center"
    >
      <SilkWaveBg />

      <div className="relative z-10 flex flex-col items-center w-full">
        <span className="tg bl">Building digital futures</span>

        <h1
          className="bl mt-[26px] font-medium text-white max-w-[9em]"
          style={{
            fontSize: "clamp(42px, 10vw, 96px)",
            textShadow: "0 0 40px rgba(255, 190, 140, 0.4)",
          }}
        >
          Your Business. Our Digital Magic.
        </h1>

        <p className="bl max-w-[30ch] mx-auto mt-6 mb-[30px] text-[17px] text-[#fff0e6]/90">
          We build powerful websites, create engaging content and run strategic
          digital campaigns that turn businesses into brands.
        </p>

        <div className="bl flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="pillb cursor-pointer border-0"
          >
            Start Your Project
          </button>
          <button
            type="button"
            onClick={onOpenBrochure}
            className="btn2 !w-auto !px-7 !py-4 cursor-pointer"
          >
            Brochure &amp; Prices
          </button>
        </div>
      </div>

      {/* Marquee */}
      <div className="mq relative z-10" aria-hidden="true">
        <div className="mq-track">
          <span>Websites</span>
          <span>Branding</span>
          <span>Social Media</span>
          <span>Reels</span>
          <span>Meta Ads</span>
          <span>Websites</span>
          <span>Branding</span>
          <span>Social Media</span>
          <span>Reels</span>
          <span>Meta Ads</span>
        </div>
      </div>

      <p className="relative z-10 mt-[26px] text-white/85 text-[16px] bl">
        Creative minds. Smart technology. Measurable growth.
      </p>
    </section>
  );
};
