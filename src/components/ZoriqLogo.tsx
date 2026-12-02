import React from "react";

interface ZoriqLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const ZoriqLogo: React.FC<ZoriqLogoProps> = ({
  className = "",
  size = "md",
}) => {
  const iconSizes = {
    sm: "w-7 h-7",
    md: "w-8 h-8",
    lg: "w-10 h-10",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="zoriqLogoGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF8A3D" />
            <stop offset="50%" stopColor="#FF3B30" />
            <stop offset="100%" stopColor="#C81E4A" />
          </linearGradient>
        </defs>
        <rect
          x="1.5"
          y="1.5"
          width="45"
          height="45"
          rx="12"
          fill="rgba(255,255,255,0.04)"
          stroke="url(#zoriqLogoGrad)"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        <path
          d="M14 15.5H34L15 32.5H34"
          stroke="url(#zoriqLogoGrad)"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="34.5" cy="15.5" r="2" fill="#FF8A3D" />
      </svg>
      <span
        className={`font-display font-bold tracking-[0.14em] text-softwhite ${textSizes[size]}`}
      >
        ZORIQ
      </span>
    </span>
  );
};
