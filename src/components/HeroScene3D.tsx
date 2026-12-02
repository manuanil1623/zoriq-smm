import React, { useState } from "react";
import { usePerformanceMode } from "../hooks/usePerformanceMode";
import heroLiquidGlassBg from "../assets/liquid-glass-bg.jpg";

export const HeroScene3D: React.FC = () => {
  const { prefersReducedMotion } = usePerformanceMode();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 16;
    const y = (e.clientY / window.innerHeight - 0.5) * 12;
    setOffset({ x, y });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Primary Liquid Glass Theme Background */}
      <img
        src={heroLiquidGlassBg}
        alt=""
        style={{
          transform: prefersReducedMotion
            ? "scale(1.03)"
            : `translate3d(${-offset.x}px, ${-offset.y}px, 0) scale(1.06)`,
        }}
        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out will-change-transform"
      />

      {/* Crisp Editorial Readability Scrims */}
      <div className="absolute inset-0 bg-gradient-to-r from-midnight/95 via-midnight/75 to-midnight/25 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-midnight/65 pointer-events-none" />
    </div>
  );
};
