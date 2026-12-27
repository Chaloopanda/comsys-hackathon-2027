"use client";

import React from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  eventMeta,
  getPrimaryRegistrationUrl,
  tracks,
} from "@/config/hackathon";

interface HeroProps {
  onOpenNotify: () => void;
}

export function Hero({ onOpenNotify }: HeroProps) {
  const registrationUrl = getPrimaryRegistrationUrl();

  return (
    <section
      id="top"
      className="relative bg-[#090909] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="editorial-shell grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        {/* Left monumental event title — represents the full hackathon, not one track */}
        <div className="lg:col-span-7">
          <p className="flex items-center gap-3 font-mono text-[12px] tracking-[0.04em] text-[#C6A55B]">
            <span
              aria-hidden="true"
              className="inline-block h-[1px] w-7 bg-[#E8BD54]"
            />
            <span>{eventMeta.eyebrowText}</span>
          </p>

          <h1 className="mt-5 font-display text-[clamp(2.7rem,11vw,4.5rem)] leading-[0.92] font-semibold tracking-[-0.045em] text-[#F5F3EE] sm:mt-7 md:text-[4.8rem] lg:text-[clamp(4.4rem,6.5vw,6.4rem)]">
            <span className="block">COMSYS</span>
            <span className="block text-[#E8BD54]">HACKATHON</span>
            <span className="block tabular-nums">2027</span>
          </h1>

          <p className="mt-6 max-w-[44ch] text-[17px] leading-[1.55] text-[#A6A6A6] sm:mt-8 sm:text-[19px]">
            Two independent competition tracks organized by COMSYS Educational
            Trust, Kolkata.
          </p>

          <div className="mt-7 flex flex-col items-start gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            {registrationUrl ? (
              <a
                href={registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 w-full items-center justify-center gap-3 rounded-[3px] bg-[#E8BD54] px-6 text-[15px] font-semibold text-[#090909] transition-colors duration-150 hover:bg-[#F2CB6B] sm:w-auto"
              >
                Register now
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenNotify}
                className="group inline-flex h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-[3px] bg-[#E8BD54] px-6 text-[15px] font-semibold text-[#090909] transition-colors duration-150 hover:bg-[#F2CB6B] sm:w-auto"
              >
                Notify me
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            )}

            <a
              href="#tracks"
              className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-[#F5F3EE] underline decoration-[#292929] underline-offset-8 transition-colors duration-150 hover:text-[#E8BD54] hover:decoration-[#E8BD54]"
            >
              Explore both tracks
              <ArrowDown className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Right balanced Two-Track Index — equal visual weight, zero inter-relation */}
        <div className="lg:col-span-5">
          <p className="mb-3 font-mono text-[12px] tracking-[0.04em] text-[#898989]">
            2027 Tracks · Independent
          </p>

          <ul className="divide-y divide-[#292929] border-t border-b border-[#292929]">
            {tracks.map((track, idx) => (
              <li key={track.id}>
                <a
                  href={`#track-0${idx + 1}`}
                  className="group flex items-start justify-between gap-4 py-6 transition-colors duration-150 hover:bg-[#111111]/70 sm:py-7"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-[12px] tracking-[0.04em] text-[#E8BD54]">
                      {track.code}
                    </span>
                    <h2 className="mt-1.5 font-display text-[22px] leading-[1.2] font-medium tracking-[-0.02em] text-[#F5F3EE] transition-colors group-hover:text-[#E8BD54] sm:text-[24px]">
                      {track.title}
                    </h2>
                    <p className="mt-1.5 text-[14px] text-[#898989]">
                      {track.statusNote}
                    </p>
                  </div>
                  <ArrowDown
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-[#898989] transition-transform duration-150 group-hover:translate-y-0.5 group-hover:text-[#E8BD54]"
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-[#898989]">
            <span>{eventMeta.registrationStatus}</span>
            <span>Dates &amp; venue TBA</span>
            <span>{eventMeta.teamSizeShort}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
