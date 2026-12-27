import React from "react";
import { judgingCriteria, rulesAndEligibility } from "@/config/hackathon";

const SEGMENT_TONES = [
  "bg-[#E8BD54]",
  "bg-[#C6A55B]",
  "bg-[#8F7A47]",
  "bg-[#4A463B]",
] as const;

export function Guidelines() {
  return (
    <section
      id="guidelines"
      className="border-t border-[#292929] bg-[#111111] py-20 sm:py-24 lg:py-28"
    >
      <div className="editorial-shell">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.0] font-semibold tracking-[-0.035em] text-[#F5F3EE]">
              Rules &amp; Evaluation
            </h2>
          </div>
          <p className="max-w-[44ch] text-[15px] leading-[1.6] text-[#A6A6A6] lg:col-span-5">
            Tentative rubric and submission expectations. Final weights publish
            with the official Track 01 and Track 02 rulebooks.
          </p>
        </div>

        {/* Tasteful proportional horizontal rubric graphic (not a dashboard) */}
        <div className="mt-14 border-t border-b border-[#292929] py-10">
          <p className="font-mono text-[12px] tracking-[0.03em] text-[#C6A55B]">
            Tentative evaluation weighting
          </p>

          <div
            role="img"
            aria-label="Evaluation weights: Quantitative performance 35%, Methodology and rigor 30%, Reproducibility and code 20%, Presentation and clarity 15%"
            className="mt-5 flex h-3 w-full gap-[2px] overflow-hidden"
          >
            {judgingCriteria.map((criterion, idx) => (
              <div
                key={criterion.label}
                style={{ width: `${criterion.weight}%` }}
                className={`${SEGMENT_TONES[idx % SEGMENT_TONES.length]} h-full`}
              />
            ))}
          </div>

          <div className="mt-7 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {judgingCriteria.map((criterion, idx) => (
              <div key={criterion.label} className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`inline-block h-2.5 w-2.5 shrink-0 ${
                      SEGMENT_TONES[idx % SEGMENT_TONES.length]
                    }`}
                  />
                  <span className="font-display text-[28px] font-medium tracking-[-0.02em] text-[#F5F3EE] tabular-nums">
                    {criterion.weight}%
                  </span>
                </div>
                <h3 className="font-display text-[17px] font-medium text-[#F5F3EE]">
                  {criterion.label}
                </h3>
                <p className="text-[14px] leading-[1.55] text-[#898989]">
                  {criterion.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Open document-style rules layout */}
        <div className="mt-14 grid grid-cols-1 gap-x-14 gap-y-12 md:grid-cols-2">
          {rulesAndEligibility.map((category) => (
            <div key={category.title} className="border-t border-[#292929] pt-6">
              <h3 className="font-display text-[22px] font-medium tracking-[-0.02em] text-[#F5F3EE]">
                {category.title}
              </h3>
              <ul className="mt-4 space-y-3 text-[15px] leading-[1.6] text-[#A6A6A6]">
                {category.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[10px] h-[1px] w-3 shrink-0 bg-[#C6A55B]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
