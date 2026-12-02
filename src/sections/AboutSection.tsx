import React from "react";
import { Compass, Globe2, Layers3 } from "lucide-react";
import about3dImage from "../assets/about-3d.jpg";

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="sec text-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* 3D Technology Artwork */}
        <div className="lg:col-span-5 bl">
          <div className="relative rounded-[22px] overflow-hidden border border-[var(--ln)] bg-[var(--card)] p-3">
            <img
              src={about3dImage}
              alt="Abstract 3D liquid glass sculpture representing ZORIQ digital architecture"
              loading="lazy"
              className="w-full aspect-square object-cover rounded-2xl"
            />
            <div className="mt-3 px-2 pb-1 flex items-center justify-between text-xs text-[var(--mut)]">
              <span>ZORIQ STUDIO · INDIA &amp; DUBAI</span>
              <span className="text-white">We Build. We Brand. We Grow.</span>
            </div>
          </div>
        </div>

        {/* Editorial Content */}
        <div className="lg:col-span-7 bl">
          <span className="tg">About</span>
          <h2
            className="mt-[18px] mb-4 font-medium text-white"
            style={{ fontSize: "clamp(34px, 5.5vw, 56px)" }}
          >
            We build digital identities
          </h2>

          <p className="text-[16px] text-[var(--mut)] leading-relaxed max-w-[52ch]">
            ZORIQ is a creative digital agency focused on helping businesses
            grow in an increasingly digital world. We combine modern website
            development, creative branding, social media content and performance
            marketing to help brands connect with their customers.
          </p>

          <div className="cd mt-6">
            <span className="tg">Our Mission</span>
            <p className="mt-3 text-[16px] text-white leading-relaxed">
              &ldquo;Our mission is to make professional digital solutions
              accessible to every ambitious business.&rdquo;
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-[14px]">
            <div className="cd !p-5">
              <Globe2 className="w-5 h-5 text-white mb-2.5" />
              <h3 className="text-base font-medium text-white">Global Reach</h3>
              <p className="mt-1 text-xs text-[var(--mut)]">
                Tailored for businesses across India, Dubai, and international
                markets.
              </p>
            </div>
            <div className="cd !p-5">
              <Layers3 className="w-5 h-5 text-white mb-2.5" />
              <h3 className="text-base font-medium text-white">Full-Stack Craft</h3>
              <p className="mt-1 text-xs text-[var(--mut)]">
                Hospitality, retail, clinics, fitness, real estate, and startups.
              </p>
            </div>
            <div className="cd !p-5">
              <Compass className="w-5 h-5 text-white mb-2.5" />
              <h3 className="text-base font-medium text-white">Brand First</h3>
              <p className="mt-1 text-xs text-[var(--mut)]">
                Every pixel, reel, and campaign aligned with your identity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
