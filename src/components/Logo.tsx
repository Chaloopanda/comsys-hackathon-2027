import React from "react";

interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function Logo({ compact = false, className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="10" fill="#00060D" />
        <rect
          x="2.5"
          y="2.5"
          width="59"
          height="59"
          rx="8"
          stroke="#2A3FE5"
          strokeWidth="2.5"
          strokeDasharray="4 4"
        />
        {/* Animated Pac-Man eating a white pellet */}
        <path
          d="M29 32 L45 21 A18 18 0 1 0 45 43 Z"
          fill="#FFCC00"
        />
        <circle cx="28" cy="21" r="2.4" fill="#00060D" />
        <circle cx="49" cy="32" r="3.4" fill="#FAFAFA" />
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-base font-bold tracking-[-0.02em] text-[#FAFAFA]">
            COMSYS <span className="text-[#FFCC00]">&apos;27</span>
          </span>
          <span className="mt-1 text-[11px] font-medium text-[#9EB8CC]">
            Educational Trust
          </span>
        </span>
      )}
    </span>
  );
}
