import React from "react";
import { ArrowUpRight } from "lucide-react";
import { pastEditions } from "@/config/hackathon";

export function Legacy() {
  return (
    <section
      id="legacy"
      className="border-t border-[#292929] bg-[#111111] py-20 sm:py-24 lg:py-28"
    >
      <div className="editorial-shell">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.0] font-semibold tracking-[-0.035em] text-[#F5F3EE]">
              Past Editions
            </h2>
          </div>
          <p className="max-w-[46ch] text-[15px] leading-[1.6] text-[#A6A6A6] lg:col-span-5">
            Six verified COMSYS hackathons held between 2023 and 2025 across
            NLP, climate forecasting, speech, adverse-condition vision, and
            audio forensics.
          </p>
        </div>

        <ol className="mt-14 divide-y divide-[#292929] border-t border-b border-[#292929]">
          {pastEditions.map((ed) => (
            <li
              key={ed.edition}
              className="group grid grid-cols-1 gap-4 py-8 transition-colors duration-150 lg:grid-cols-12 lg:items-start lg:gap-8"
            >
              {/* Year + Edition number */}
              <div className="flex items-baseline gap-4 lg:col-span-2 lg:flex-col lg:gap-1">
                <span className="font-display text-[34px] leading-none font-medium tracking-[-0.03em] text-[#F5F3EE] tabular-nums lg:text-[42px]">
                  {ed.year}
                </span>
                <span className="font-mono text-[12px] tracking-[0.04em] text-[#C6A55B] tabular-nums">
                  No. {ed.number}
                </span>
              </div>

              {/* Title + association + concise summary */}
              <div className="lg:col-span-6">
                <h3 className="font-display text-[22px] font-medium tracking-[-0.02em] text-[#F5F3EE] sm:text-[24px]">
                  {ed.edition}
                </h3>
                <p className="mt-1 font-mono text-[12px] text-[#898989]">
                  {ed.association} · {ed.venue}
                </p>
                <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.6] text-[#A6A6A6]">
                  {ed.summary}
                </p>
              </div>

              {/* Verified stats + accurate source label */}
              <div className="flex flex-wrap items-center justify-between gap-4 lg:col-span-4 lg:flex-col lg:items-end lg:gap-3 lg:text-right">
                <p className="font-mono text-[12px] text-[#F5F3EE]/90 tabular-nums">
                  {ed.stats}
                </p>
                <a
                  href={ed.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-[13px] font-medium text-[#C6A55B] underline decoration-[#292929] underline-offset-4 transition-colors duration-150 hover:text-[#E8BD54] hover:decoration-[#E8BD54]"
                >
                  {ed.sourceLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-6 max-w-[70ch] text-[13px] leading-relaxed text-[#898989]">
          Note: Direct hackathon archive pages exist for Editions 01–03 on
          comsystrust.org. Editions 04–06 link to their parent conference
          portals. The 2027 hackathon venue is separate from prior conference
          locations.
        </p>
      </div>
    </section>
  );
}
