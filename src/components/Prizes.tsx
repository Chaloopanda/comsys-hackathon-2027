import React from "react";
import { featureFlags, prizes, recognitionItems } from "@/config/hackathon";

export function Prizes() {
  const revealed = featureFlags.prizesRevealed;

  return (
    <section
      id="prizes"
      className="border-t border-[#292929] bg-[#090909] py-20 sm:py-24 lg:py-28"
    >
      <div className="editorial-shell">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.0] font-semibold tracking-[-0.035em] text-[#F5F3EE]">
              Prizes &amp; Recognition
            </h2>
          </div>
          <p className="max-w-[44ch] text-[15px] leading-[1.6] text-[#A6A6A6] lg:col-span-5">
            {revealed
              ? "Official cash awards and citations across both competition tracks."
              : "Award amounts are confirmed alongside registration. All eligible participants receive verified COMSYS Educational Trust certificates."}
          </p>
        </div>

        {revealed ? (
          <div className="mt-14 divide-y divide-[#292929] border-t border-b border-[#292929]">
            {prizes.map((tier) => (
              <div
                key={tier.id}
                className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:items-baseline"
              >
                <span className="font-mono text-[12px] tracking-[0.04em] text-[#C6A55B] sm:col-span-3">
                  0{tier.rank} · {tier.label}
                </span>
                <div className="sm:col-span-5">
                  <h3 className="font-display text-[26px] font-medium tracking-[-0.02em] text-[#F5F3EE]">
                    {tier.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] text-[#898989]">
                    {tier.citation}
                  </p>
                </div>
                <p className="font-display text-[32px] font-semibold tracking-[-0.025em] text-[#E8BD54] tabular-nums sm:col-span-4 sm:text-right">
                  {tier.amount ?? "TBA"}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-14 border-t border-b border-[#292929] py-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="font-mono text-[12px] tracking-[0.04em] text-[#C6A55B]">
                  Cash awards &amp; citations
                </p>
                <p className="mt-3 max-w-[38ch] font-display text-[26px] leading-[1.2] font-medium tracking-[-0.02em] text-[#F5F3EE] sm:text-[30px]">
                  First, second, and third place honors will be published with
                  the official launch notice.
                </p>
              </div>

              <div className="divide-y divide-[#292929] border-t border-[#292929] lg:col-span-7 lg:border-t-0">
                {recognitionItems.map((item, idx) => (
                  <div
                    key={item.title}
                    className="grid grid-cols-1 gap-2 py-5 first:pt-5 lg:first:pt-0 sm:grid-cols-12 sm:gap-4"
                  >
                    <span className="font-mono text-[12px] text-[#898989] tabular-nums sm:col-span-2">
                      0{idx + 1}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-[19px] font-medium text-[#F5F3EE]">
                        {item.title}
                      </h3>
                      <p className="mt-1 max-w-[52ch] text-[14px] leading-[1.6] text-[#A6A6A6]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
