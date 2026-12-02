import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "../data/agencyData";
import { ZoriqLogo } from "./ZoriqLogo";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
      let current = "#home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = `#${id}`;
          }
        }
      }
      setActiveSection(current);
    };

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
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto max-w-6xl rounded-full px-4 sm:px-6 py-2.5 transition-all duration-300 pointer-events-auto flex items-center justify-between ${
          scrolled ? "liquid-glass-nav-scrolled" : "liquid-glass-nav"
        }`}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan rounded-lg"
          aria-label="ZORIQ Home"
        >
          <ZoriqLogo size="sm" />
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-full ${
                    isActive
                      ? "text-softwhite"
                      : "text-lightgrey/75 hover:text-softwhite"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute left-3 right-3 bottom-1 h-[2px] rounded-full bg-gradient-to-r from-cyan via-electric to-violet"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA & Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact");
            }}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-electric to-violet px-4 py-2 text-xs sm:text-sm font-semibold text-softwhite shadow-glow-blue transition-all duration-300 hover:scale-[1.03] hover:shadow-glow-violet focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
          >
            Let&apos;s Talk
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/5 text-softwhite hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden mx-auto max-w-6xl mt-3 rounded-3xl liquid-glass-nav-scrolled p-5 pointer-events-auto"
          >
            <ul className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl text-base font-medium transition-colors ${
                        isActive
                          ? "bg-white/10 text-softwhite border border-white/15"
                          : "text-lightgrey/80 hover:bg-white/5 hover:text-softwhite"
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-cyan shadow-[0_0_10px_#45D9FF]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 pt-4 border-t border-white/10">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("#contact");
                }}
                className="flex items-center justify-center gap-2 w-full rounded-2xl bg-gradient-to-r from-electric to-violet py-3.5 text-sm font-semibold text-softwhite shadow-glow-blue"
              >
                Let&apos;s Talk
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
