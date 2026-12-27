"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Scan } from "lucide-react";
import { tracks } from "@/config/hackathon";
import { HowrahComparison } from "./HowrahComparison";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Challenges() {
  const [showRefAnnotations, setShowRefAnnotations] = useState(true);

  return (
    <section
      id="tracks"
      className="border-t border-[#292929] bg-[#090909] py-20 sm:py-24 lg:py-28"
    >
      <div className="editorial-shell">
        {/* Heading block */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.0] font-semibold tracking-[-0.035em] text-[#F5F3EE]">
              Challenges
            </h2>
          </div>
          <p className="max-w-[46ch] text-[16px] leading-[1.6] text-[#A6A6A6] lg:col-span-5">
            Two independent competition tracks with no overlap in problem
            statement or deliverables. Participants choose the track suited to
            their team.
          </p>
        </div>

        {/* Equal 50/50 independent tracks spread */}
        <div className="mt-14 grid grid-cols-1 border-t border-b border-[#292929] lg:mt-16 lg:grid-cols-2">
          {tracks.map((track, trackIdx) => (
            <motion.article
              key={track.id}
              id={`track-0${trackIdx + 1}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: trackIdx * 0.06, ease: EASE }}
              className={`flex scroll-mt-24 flex-col py-10 lg:py-12 ${
                trackIdx === 0
                  ? "border-b border-[#292929] lg:border-r lg:border-b-0 lg:pr-12 xl:pr-14"
                  : "lg:pl-12 xl:pl-14"
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p
                  className={`font-mono text-[12px] tracking-[0.04em] ${
                    track.isConfirmedFocus ? "text-[#E8BD54]" : "text-[#C6A55B]"
                  }`}
                >
                  {track.code}
                </p>
                <p className="text-[13px] text-[#898989]">{track.statusNote}</p>
              </div>

              <h3 className="mt-4 font-display text-[clamp(1.75rem,2.7vw,2.45rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-[#F5F3EE]">
                {track.title}
              </h3>

              <p className="mt-1.5 font-mono text-[12px] text-[#898989]">
                {track.subtitle}
              </p>

              <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-[#A6A6A6]">
                {track.shortDescription}
              </p>

              {track.pipeline && (
                <ol
                  className="mt-8 divide-y divide-[#292929] border-t border-b border-[#292929]"
                  aria-label={`${track.code} overview`}
                >
                  {track.pipeline.map((stage) => (
                    <li
                      key={stage.step}
                      className="grid grid-cols-12 items-baseline gap-3 py-4"
                    >
                      <span
                        className={`col-span-2 font-mono text-[12px] tabular-nums sm:col-span-1 ${
                          track.isConfirmedFocus
                            ? "text-[#E8BD54]"
                            : "text-[#898989]"
                        }`}
                      >
                        {stage.step}
                      </span>
                      <div className="col-span-10 sm:col-span-11">
                        <h4 className="font-display text-[17px] font-medium tracking-[-0.015em] text-[#F5F3EE]">
                          {stage.label}
                        </h4>
                        <p className="mt-1 text-[14px] leading-[1.55] text-[#898989]">
                          {stage.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              )}

              <p className="mt-6 max-w-[52ch] text-[14px] leading-[1.6] text-[#898989] lg:mt-auto lg:pt-6">
                {track.problemStatementNote}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Dedicated, clearly separated Track 01 visual walkthrough (moved out of Hero) */}
        <details
          id="track-01-walkthrough"
          open
          className="group mt-12 border-t border-b border-[#292929] py-6 lg:mt-14"
        >
          <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4 py-2">
            <div>
              <p className="font-mono text-[12px] tracking-[0.04em] text-[#C6A55B]">
                Track 01 · Optional visual walkthrough
              </p>
              <h3 className="mt-1 font-display text-[22px] font-medium tracking-[-0.02em] text-[#F5F3EE] sm:text-[26px]">
                Howrah Bridge haze &amp; annotation demo
              </h3>
            </div>

            <span className="inline-flex min-h-[40px] items-center gap-2 rounded-[3px] border border-[#292929] px-4 font-mono text-[12px] text-[#E8BD54] transition-colors group-hover:border-[#E8BD54]">
              <span className="group-open:hidden">Open walkthrough +</span>
              <span className="hidden group-open:inline">Hide walkthrough −</span>
            </span>
          </summary>

          <div className="mt-8 space-y-12 pb-4">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <p className="max-w-[36ch] text-[15px] leading-[1.65] text-[#A6A6A6]">
                  Illustrative Kolkata photography showing how atmospheric haze
                  affects visibility and image-level classification. Drag the
                  divider to compare original and simulated haze, or toggle the
                  illustrative annotation overlay.
                </p>
                <p className="mt-4 max-w-[36ch] text-[13px] leading-relaxed text-[#898989]">
                  Applies to Track 01 only. Photographs are Wikimedia Commons
                  examples outside the official dataset.
                </p>
              </div>
              <div className="lg:col-span-8">
                <HowrahComparison />
              </div>
            </div>

            {/* Real fog & Kolkata taxi illustrative pair with toggleable annotation labels */}
            <div className="border-t border-[#292929] pt-10">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-[12px] tracking-[0.04em] text-[#C6A55B]">
                  Additional illustrative references · Track 01
                </p>
                <button
                  type="button"
                  onClick={() => setShowRefAnnotations((prev) => !prev)}
                  aria-pressed={showRefAnnotations}
                  className={`inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-[3px] border px-3 font-mono text-[12px] transition-colors duration-150 ${
                    showRefAnnotations
                      ? "border-[#E8BD54]/60 bg-[#E8BD54]/12 text-[#E8BD54]"
                      : "border-[#292929] bg-[#111111] text-[#A6A6A6] hover:border-[#4A4A44] hover:text-[#F5F3EE]"
                  }`}
                >
                  <Scan className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {showRefAnnotations ? "Annotations: On" : "Annotations: Off"}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8 lg:gap-12">
                <figure className="flex flex-col">
                  <div className="relative overflow-hidden bg-[#171717]">
                    <img
                      src="/images/howrah-foggy-1200.webp"
                      srcSet="/images/howrah-foggy-760.webp 760w, /images/howrah-foggy-1200.webp 1200w"
                      sizes="(max-width: 767px) 100vw, 50vw"
                      width={1200}
                      height={780}
                      loading="lazy"
                      decoding="async"
                      alt="Birds flying in sharp focus while the far steel truss of Howrah Bridge recedes into real Kolkata fog"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    {showRefAnnotations && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-3 border border-[#E8BD54]/35"
                      >
                        <div className="absolute top-2.5 left-2.5 bg-[#090909]/85 px-2.5 py-1 font-mono text-[11px] text-[#E8BD54]">
                          Real atmospheric fog · Illustrative
                        </div>
                      </div>
                    )}
                  </div>
                  <figcaption className="mt-4">
                    <p className="font-mono text-[12px] tracking-[0.03em] text-[#E8BD54]">
                      01 &nbsp;/&nbsp; Restoration reference
                    </p>
                    <h4 className="mt-1.5 font-display text-[21px] font-medium tracking-[-0.02em] text-[#F5F3EE] sm:text-[24px]">
                      What survives real fog
                    </h4>
                    <p className="mt-1.5 max-w-[52ch] text-[14px] leading-[1.6] text-[#A6A6A6]">
                      Foreground birds remain sharp while distant steel fades
                      into scattering mist. Depth-aware restoration recovers
                      structure without inventing detail.
                    </p>
                  </figcaption>
                </figure>

                <figure className="flex flex-col">
                  <div className="relative overflow-hidden bg-[#171717]">
                    <img
                      src="/images/howrah-taxi-1200.webp"
                      srcSet="/images/howrah-taxi-760.webp 760w, /images/howrah-taxi-1200.webp 1200w"
                      sizes="(max-width: 767px) 100vw, 50vw"
                      width={1200}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      alt="Yellow Kolkata Ambassador taxi moving under warm evening lights near Howrah Bridge"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    {showRefAnnotations && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-3 border border-[#E8BD54]/35"
                      >
                        <div className="absolute top-2.5 left-2.5 bg-[#090909]/85 px-2.5 py-1 font-mono text-[11px] text-[#E8BD54]">
                          Example label: Taxi (not official class)
                        </div>
                      </div>
                    )}
                  </div>
                  <figcaption className="mt-4">
                    <p className="font-mono text-[12px] tracking-[0.03em] text-[#E8BD54]">
                      02 &nbsp;/&nbsp; Classification illustration
                    </p>
                    <h4 className="mt-1.5 font-display text-[21px] font-medium tracking-[-0.02em] text-[#F5F3EE] sm:text-[24px]">
                      Clearer frames, steadier predictions
                    </h4>
                    <p className="mt-1.5 max-w-[52ch] text-[14px] leading-[1.6] text-[#A6A6A6]">
                      Downstream classification assigns an image-level label
                      after restoration. Both photos sit outside the official
                      dataset; the taxi is not an official class.
                    </p>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}
