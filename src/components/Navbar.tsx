import React, { useEffect, useState } from "react";
import { NAV_LINKS } from "../data/agencyData";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[60] flex items-center justify-between px-[22px] py-4 transition-colors duration-300 ${
          scrolled
            ? "bg-[#050203]/60 backdrop-blur-md"
            : "bg-transparent"
        }`}
        style={{ paddingTop: "calc(16px + env(safe-area-inset-top, 0px))" }}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="font-bold text-[24px] tracking-[-0.05em] text-white no-underline"
        >
          ZORIQ
        </a>

        <nav aria-label="Main" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="text-[14px] text-white/75 hover:text-white transition-colors no-underline"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact");
            }}
            className="text-[14px] font-bold text-white no-underline"
          >
            Let&apos;s Grow
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          className="md:hidden bg-transparent border-0 w-10 h-10 cursor-pointer grid place-content-center gap-[7px]"
        >
          <span className="block w-6 h-[2px] bg-white" />
          <span className="block w-6 h-[2px] bg-white" />
        </button>
      </header>

      {/* Mobile Fullscreen Glass Overlay */}
      <div
        className={`ov ${mobileOpen ? "on" : ""}`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex justify-between items-center mb-20">
          <span className="font-bold text-[24px] tracking-[-0.05em] text-white">
            ZORIQ
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="bg-transparent border-0 text-white text-[34px] leading-none cursor-pointer"
          >
            ×
          </button>
        </div>

        <nav className="flex flex-col">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="block text-[30px] tracking-[-0.03em] text-white no-underline py-2.5"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact");
            }}
            className="block text-[30px] tracking-[-0.03em] text-white font-bold no-underline py-2.5 mt-10"
          >
            Let&apos;s Grow
          </a>
        </nav>
      </div>
    </>
  );
};
