import React from "react";
import { ArrowUpRight } from "lucide-react";
import { eventMeta } from "@/config/hackathon";

/**
 * Deliberate off-white editorial paper band (#EDEBE4) to interrupt the
 * continuous dark surface and give the page strong typographic rhythm.
 */
export function About() {
  return (
    <section
      id="about"
      className="paper-band border-t border-[#CCC9BF] bg-[#EDEBE4] py-20 text-[#141413] sm:py-24 lg:py-28"
    >
      <div className="editorial-shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-[12px] tracking-[0.04em] text-[#856614]">
              Established
            </p>
            <p
              aria-hidden="true"
              className="mt-2 font-display text-[clamp(4.5rem,11vw,8.5rem)] leading-[0.86] font-semibold tracking-[-0.05em] text-[#141413] tabular-nums"
            >
              2022
            </p>
            <p className="mt-5 text-[14px] text-[#57554F]">
              Kolkata, West Bengal, India
            </p>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div>
              <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-[#141413]">
                About COMSYS
              </h2>
              <div className="mt-6 space-y-5 text-[17px] leading-[1.68] text-[#2F2E2B]">
                <p>
                  COMSYS Educational Trust is a registered non-profit academic
                  trust founded in Kolkata in 2022. It convenes the
                  international COMSYS and ICDEC conference series alongside
                  applied computing competitions for students and researchers.
                </p>
                <p>
                  Across six hackathons since 2023, problem sets have focused on
                  reproducible evaluation rather than static slide decks — from
                  climate forecasting and speech recognition to adverse-weather
                  face intelligence and audio deepfake detection.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-[#CCC9BF] pt-6">
              <a
                href={eventMeta.organizerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-[#141413] underline decoration-[#9B978C] underline-offset-6 transition-colors hover:text-[#856614] hover:decoration-[#856614]"
              >
                comsystrust.org
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={eventMeta.conferenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-[#141413] underline decoration-[#9B978C] underline-offset-6 transition-colors hover:text-[#856614] hover:decoration-[#856614]"
              >
                comsysconf.org
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
