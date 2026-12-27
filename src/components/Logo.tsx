import React from "react";

interface LogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * Minimal geometric wordmark referencing the Howrah Bridge cantilever truss.
 */
export function Logo({ compact = false, className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="30"
        height="26"
        viewBox="0 0 40 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M2 29V6l9 13 9-13 9 13 9-13v23"
          stroke="#E8BD54"
          strokeWidth="2.4"
          strokeLinejoin="miter"
        />
        <path d="M2 23.5h36" stroke="#E8BD54" strokeWidth="2" />
        <path d="M2 6l18 7L38 6" stroke="#E8BD54" strokeWidth="1.6" />
      </svg>

      {!compact && (
        <span className="font-display text-[17px] font-semibold tracking-[-0.03em] text-[#F5F3EE]">
          COMSYS <span className="text-[#E8BD54]">&rsquo;27</span>
        </span>
      )}
    </span>
  );
}
