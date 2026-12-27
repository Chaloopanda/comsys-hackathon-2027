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
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="12"
          fill={isLight ? "#162d42" : "#0c1f30"}
        />
        <path
          d="M32 14L48 22V33C48 41.8 41.2 48.2 32 50.5C22.8 48.2 16 41.8 16 33V22L32 14Z"
          stroke="#d4b457"
          strokeWidth="2.4"
        />
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fontFamily="Georgia, Cambria, serif"
          fontWeight="500"
          fontSize="21"
          fill="#ffffff"
        >
          C
        </text>
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-base font-medium tracking-[-0.01em] ${
              isLight ? "text-white" : "text-[#0c1f30]"
            }`}
          >
            COMSYS Hackathon 2027
          </span>
          <span
            className={`mt-1 text-xs ${
              isLight ? "text-[#b8c4cf]" : "text-[#5d6e7e]"
            }`}
          >
            COMSYS Educational Trust
          </span>
        </span>
      )}
    </span>
  );
}
