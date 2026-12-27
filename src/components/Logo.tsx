import React from "react";

interface LogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

export function Logo({
  variant = "dark",
  compact = false,
  className = "",
}: LogoProps) {
  const isLight = variant === "light";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="10" fill="#011523" />
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="8"
          stroke="#e0be53"
          strokeWidth="2.5"
        />
        <path
          d="M32 13L50 22V33C50 42.5 42.4 49.4 32 52C21.6 49.4 14 42.5 14 33V22L32 13Z"
          stroke="#0088cc"
          strokeWidth="2.4"
          fill="#05263d"
        />
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fontFamily="Georgia, Cambria, serif"
          fontWeight="700"
          fontSize="21"
          fill="#e0be53"
        >
          C
        </text>
      </svg>

      {!compact && (
        <span className="flex flex-col leading-tight">
          <span
            className={`font-display text-[15px] font-bold tracking-tight sm:text-base ${
              isLight ? "text-white" : "text-[#011523]"
            }`}
          >
            COMSYS <span className={isLight ? "text-[#e0be53]" : "text-[#026191]"}>Hackathon 2027</span>
          </span>
          <span
            className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
              isLight ? "text-slate-300" : "text-slate-500"
            }`}
          >
            COMSYS Educational Trust
          </span>
        </span>
      )}
    </span>
  );
}
