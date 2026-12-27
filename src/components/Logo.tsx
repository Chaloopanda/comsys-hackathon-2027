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
        {/* Two-color Riso offset registration mark */}
        <path
          d="M36 16L52 24.5V35.5C52 44.4 45.2 50.8 36 53C26.8 50.8 20 44.4 20 35.5V24.5L36 16Z"
          fill="#0088CC"
          opacity="0.9"
        />
        <path
          d="M29 12L45 20.5V31.5C45 40.4 38.2 46.8 29 49C19.8 46.8 13 40.4 13 31.5V20.5L29 12Z"
          fill="#E0BE53"
        />
        <text
          x="29"
          y="38"
          textAnchor="middle"
          fontFamily="Arial, sans-serif"
          fontWeight="900"
          fontSize="21"
          fill="#011523"
        >
          C
        </text>
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-base font-bold tracking-[-0.02em] text-[#F1F7FC]">
            COMSYS <span className="text-[#E0BE53]">&apos;27</span>
          </span>
          <span className="mt-1 font-mono text-[10px] text-[#9EB8CC]">
            Educational Trust
          </span>
        </span>
      )}
    </span>
  );
}
