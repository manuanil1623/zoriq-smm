import React from "react";
import { motion } from "framer-motion";
import { Compass, Globe2, Layers3 } from "lucide-react";
import about3dImage from "../assets/about-3d.jpg";

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-navy text-softwhite overflow-hidden"
    >
      {/* Ambient Lighting */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 -left-24 w-[460px] h-[460px] rounded-full bg-electric/15 blur-[150px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 -right-24 w-[460px] h-[460px] rounded-full bg-violet/20 blur-[150px] pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* 3D Technology Artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl overflow-hidden liquid-glass-dark p-3 shadow-glass">
              <img
                src={about3dImage}
                alt="Abstract 3D liquid glass sculpture representing ZORIQ digital architecture"
                loading="lazy"
                className="w-full aspect-square object-cover rounded-2xl"
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl liquid-glass-dark p-4 backdrop-blur-xl">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
                  ZORIQ STUDIO // INDIA &amp; DUBAI
                </span>
                <p className="mt-1 text-sm font-medium text-softwhite">
                  We Build. We Brand. We Grow.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
              06 // ABOUT ZORIQ
            </span>
            <h2
              className="mt-3 font-display font-bold text-softwhite leading-tight"
              style={{ fontSize: "clamp(1.85rem, 3.8vw, 3rem)" }}
            >
              WE DON&apos;T JUST BUILD WEBSITES.{" "}
              <span className="bg-gradient-to-r from-cyan via-electric to-violet bg-clip-text text-transparent">
                WE BUILD DIGITAL IDENTITIES.
              </span>
            </h2>

            <p className="mt-6 text-base sm:text-lg text-lightgrey/85 leading-relaxed">
              ZORIQ is a creative digital agency focused on helping businesses
              grow in an increasingly digital world. We combine modern website
              development, creative branding, social media content and
              performance marketing to help brands connect with their customers.
            </p>

            {/* Mission Panel */}
            <div className="mt-7 rounded-2xl liquid-glass-dark glass-sheen p-6 border-l-4 border-l-cyan">
              <span className="font-mono text-xs uppercase tracking-widest text-cyan">
                OUR MISSION
              </span>
              <p className="mt-2 text-base sm:text-lg font-medium text-softwhite leading-relaxed">
                &ldquo;Our mission is to make professional digital solutions
                accessible to every ambitious business.&rdquo;
              </p>
            </div>

            {/* Focus Sectors & Regions */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <Globe2 className="w-5 h-5 text-cyan mb-2" />
                <h3 className="text-sm font-display font-bold text-softwhite">
                  Global Reach
                </h3>
                <p className="mt-1 text-xs text-lightgrey/70">
                  Tailored for businesses across India, Dubai, and international
                  markets.
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <Layers3 className="w-5 h-5 text-electric mb-2" />
                <h3 className="text-sm font-display font-bold text-softwhite">
                  Full-Stack Craft
                </h3>
                <p className="mt-1 text-xs text-lightgrey/70">
                  Hospitality, retail, clinics, fitness, real estate, and
                  startups.
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <Compass className="w-5 h-5 text-violet mb-2" />
                <h3 className="text-sm font-display font-bold text-softwhite">
                  Brand First
                </h3>
                <p className="mt-1 text-xs text-lightgrey/70">
                  Every pixel, reel, and campaign aligned with your identity.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
