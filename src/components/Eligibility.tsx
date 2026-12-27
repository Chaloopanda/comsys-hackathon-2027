import React from "react";
import { eligibilityFacts } from "@/config/hackathon";

export function Eligibility() {
  return (
    <section
      id="eligibility"
      aria-labelledby="eligibility-heading"
      className="border-t border-[#292929] bg-[#111111] py-16 sm:py-20"
    >
      <div className="editorial-shell">
        <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <h2
            id="eligibility-heading"
            className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-[-0.03em] text-[#F5F3EE]"
          >
            Participation
          </h2>
          <p className="text-[14px] text-[#898989]">
            Key requirements pending final launch notice
          </p>
        </div>

        <dl className="grid grid-cols-1 gap-8 border-t border-[#292929] pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {eligibilityFacts.map((item) => (
            <div key={item.label} className="space-y-2">
              <dt className="font-mono text-[12px] tracking-[0.03em] text-[#C6A55B]">
                {item.label}
              </dt>
              <dd className="font-display text-[24px] font-medium tracking-[-0.02em] text-[#F5F3EE] tabular-nums">
                {item.value}
              </dd>
              <dd className="text-[14px] leading-[1.55] text-[#898989]">
                {item.note}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
