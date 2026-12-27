import React from "react";

interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function Logo({ compact = false, className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="10" fill="#111115" />
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="8"
          stroke="#E0BE53"
          strokeWidth="2.5"
        />
        <path
          d="M32 13L49 21.5V33C49 42.2 41.8 48.8 32 51C22.2 48.8 15 42.2 15 33V21.5L32 13Z"
          fill="#E0BE53"
        />
        <text
          x="32"
          y="40"
          textAnchor="middle"
          fontFamily="Arial, sans-serif"
          fontWeight="900"
          fontSize="23"
          fill="#09090B"
        >
          C
        </text>
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-base font-extrabold tracking-[-0.02em] text-[#FAFAFA]">
            COMSYS <span className="text-[#E0BE53]">&apos;27</span>
          </span>
          <span className="mt-0.5 font-mono text-[10px] text-[#8B8B96]">
            Educational Trust
          </span>
        </span>
      )}
    </span>
  );
}
