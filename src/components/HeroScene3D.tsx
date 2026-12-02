import React, { useState } from "react";
import { usePerformanceMode } from "../hooks/usePerformanceMode";

export const HeroScene3D: React.FC = () => {
  const { prefersReducedMotion } = usePerformanceMode();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 14;
    setOffset({ x, y });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="absolute inset-0 overflow-hidden bg-midnight"
      aria-hidden="true"
    >
      {/* Flowing Crimson-Amber Silk Light Ribbon (Obsidian Editorial Theme) */}
      <div
        style={{
          transform: prefersReducedMotion
            ? "none"
            : `translate3d(${-offset.x}px, ${-offset.y}px, 0)`,
        }}
        className="absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
      >
        {/* Upper-left to lower-right sweeping crimson & amber ribbon */}
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full opacity-90"
        >
          <defs>
            <linearGradient id="ribbonMain" x1="0%" y1="15%" x2="100%" y2="85%">
              <stop offset="0%" stopColor="#FF3B30" stopOpacity="0.85" />
              <stop offset="42%" stopColor="#FF8A3D" stopOpacity="0.95" />
              <stop offset="75%" stopColor="#E11D48" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#8F1133" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="ribbonCross" x1="100%" y1="10%" x2="0%" y2="90%">
              <stop offset="0%" stopColor="#C81E4A" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#FF5722" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#2A080E" stopOpacity="0.1" />
            </linearGradient>
            <filter id="silkBlur" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="58" />
            </filter>
            <filter id="coreBlur" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="28" />
            </filter>
          </defs>

          {/* Deep crimson atmospheric wash */}
          <ellipse
            cx="720"
            cy="470"
            rx="680"
            ry="320"
            fill="#8F1133"
            opacity="0.34"
            filter="url(#silkBlur)"
          />

          {/* Secondary crossing ribbon */}
          <path
            d="M-120 720 C 260 540, 560 440, 880 350 C 1140 275, 1320 140, 1540 20"
            stroke="url(#ribbonCross)"
            strokeWidth="190"
            strokeLinecap="round"
            filter="url(#silkBlur)"
          />

          {/* Primary luminous orange-crimson wave */}
          <path
            d="M-100 120 C 220 340, 480 490, 790 500 C 1090 510, 1280 620, 1540 760"
            stroke="url(#ribbonMain)"
            strokeWidth="175"
            strokeLinecap="round"
            filter="url(#silkBlur)"
          />

          {/* Bright warm amber-gold inner core */}
          <path
            d="M40 230 C 310 420, 560 495, 810 490 C 1040 485, 1220 560, 1460 660"
            stroke="#FFB020"
            strokeOpacity="0.48"
            strokeWidth="54"
            strokeLinecap="round"
            filter="url(#coreBlur)"
          />
        </svg>
      </div>

      {/* Subtle top & bottom obsidian vignette for editorial contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight/75 via-transparent to-midnight pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#090506_100%)] opacity-60 pointer-events-none" />
    </div>
  );
};
