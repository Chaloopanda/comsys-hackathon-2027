import React from "react";

interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function Logo({ compact = false, className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="14" fill="#011523" />
        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          rx="13"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="2"
        />
        <path
          d="M32 14L48 22V33C48 41.8 41.2 48.2 32 50.5C22.8 48.2 16 41.8 16 33V22L32 14Z"
          stroke="#E0BE53"
          strokeWidth="2.4"
        />
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fontFamily="-apple-system, BlinkMacSystemFont, sans-serif"
          fontWeight="700"
          fontSize="21"
          fill="#F5F7FA"
        >
          C
        </text>
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[15px] font-semibold tracking-[-0.015em] text-[#F5F7FA]">
            COMSYS <span className="text-[#E0BE53]">2027</span>
          </span>
          <span className="mt-0.5 text-[11px] text-[#8DA2B5]">
            Educational Trust
          </span>
        </span>
      )}
    </span>
  );
}
