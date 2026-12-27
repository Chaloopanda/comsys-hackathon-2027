"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  HelpCircle,
  Lock,
  MoveHorizontal,
  Scan,
  Unlock,
} from "lucide-react";
import { featureFlags, tracks, type TrackIconName } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

const iconMap: Record<
  TrackIconName,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  Eye,
  HelpCircle,
};

export function Tracks() {
  const revealed = featureFlags.tracksRevealed;
  const [split, setSplit] = useState(50);
  const [showBoxes, setShowBoxes] = useState(true);

  const trackOne = tracks[0];
  const trackTwo = tracks[1];
  const TrackOneIcon = iconMap[trackOne.icon];
  const TrackTwoIcon = iconMap[trackTwo.icon];

  return (
    <section
      id="tracks"
      className="scroll-mt-20 border-b border-white/10 bg-[#09090B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="Competition Tracks"
          title="Two tracks. One confirmed ML/DL vision pipeline."
          description="Drag the optical split slider right inside Track 01 to preview how hazy input frames are restored before downstream classification. Track 02 will unlock once finalized by the committee."
        />

        {/* TRACK 01 — Full-width Dramatic Feature Stage with Interactive Slider */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mt-12 overflow-hidden rounded-2xl border border-[#E0BE53]/40 bg-[#111115]"
        >
          {/* Top header bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E0BE53] text-[#09090B]">
                <TrackOneIcon className="h-5 w-5" strokeWidth={2} />
              </span>
              <div>
                <div className="font-mono text-xs font-semibold text-[#E0BE53]">
                  {trackOne.code} · Confirmed Domain
                </div>
                <h3 className="font-display text-xl font-bold text-[#FAFAFA] sm:text-2xl">
                  {trackOne.title}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowBoxes((prev) => !prev)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                showBoxes
                  ? "border-[#E0BE53]/60 bg-[#E0BE53]/15 text-[#E0BE53]"
                  : "border-white/15 bg-white/[0.04] text-[#C4C4CC] hover:text-white"
              }`}
            >
              <Scan className="h-3.5 w-3.5" strokeWidth={1.75} />
              {showBoxes ? "Detections: On" : "Detections: Off"}
            </button>
          </div>

          <div className="grid gap-0 lg:grid-cols-12">
            {/* Interactive Dehaze -> Classify Split Slider */}
            <div className="relative border-b border-white/10 bg-[#050507] lg:col-span-7 lg:border-r lg:border-b-0">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <svg
                  viewBox="0 0 800 500"
                  className="h-full w-full"
                  role="img"
                  aria-label="Interactive architectural skyline demonstrating atmospheric haze removal and downstream classification"
                >
                  <defs>
                    <linearGradient id="skyDramatic" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0b2236" />
                      <stop offset="55%" stopColor="#1e5e8a" />
                      <stop offset="100%" stopColor="#8bbbd6" />
                    </linearGradient>
                    <linearGradient id="waterDramatic" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#133d5c" />
                      <stop offset="100%" stopColor="#081624" />
                    </linearGradient>
                  </defs>

                  {/* Sky */}
                  <rect width="800" height="360" fill="url(#skyDramatic)" />
                  <circle cx="628" cy="108" r="38" fill="#F2D785" opacity="0.95" />

                  {/* Distant ridges */}
                  <path
                    d="M0 322 Q130 245 270 296 T560 274 T800 255 L800 360 L0 360 Z"
                    fill="#163c59"
                  />

                  {/* Academic skyline */}
                  <path
                    d="M0 340 L56 340 L56 270 L98 238 L140 270 L140 340 L200 340 L200 214 L282 214 L282 340 L318 340 L318 258 L360 236 L402 258 L402 340 L448 340 L448 178 L478 144 L508 178 L508 340 L572 340 L572 248 L656 248 L656 340 L724 340 L724 274 L772 274 L772 340 L800 340 L800 360 L0 360 Z"
                    fill="#091B2B"
                  />

                  {/* Warm gold window lights */}
                  <g fill="#E0BE53" opacity="0.92">
                    <rect x="220" y="238" width="12" height="18" rx="1" />
                    <rect x="248" y="238" width="12" height="18" rx="1" />
                    <rect x="220" y="272" width="12" height="18" rx="1" />
                    <rect x="248" y="272" width="12" height="18" rx="1" />
                    <rect x="466" y="198" width="24" height="20" rx="1" />
                    <rect x="466" y="236" width="24" height="20" rx="1" />
                    <rect x="594" y="270" width="14" height="16" rx="1" />
                    <rect x="622" y="270" width="14" height="16" rx="1" />
                  </g>

                  {/* Water reflection */}
                  <rect y="360" width="800" height="140" fill="url(#waterDramatic)" />
                  <g fill="#E0BE53" opacity="0.18">
                    <rect x="220" y="388" width="40" height="2" rx="1" />
                    <rect x="466" y="394" width="26" height="2" rx="1" />
                    <rect x="462" y="418" width="34" height="2" rx="1" />
                    <rect x="594" y="404" width="42" height="2" rx="1" />
                  </g>

                  {/* Toggleable downstream classification boxes */}
                  {showBoxes && (
                    <>
                      <g
                        stroke="#E0BE53"
                        strokeWidth="2"
                        fill="none"
                        strokeDasharray="6 4"
                      >
                        <rect x="436" y="138" width="84" height="206" rx="3" />
                        <rect x="190" y="204" width="102" height="140" rx="3" />
                        <rect x="562" y="238" width="104" height="106" rx="3" />
                      </g>
                      <g fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600">
                        <rect x="436" y="116" width="102" height="20" rx="3" fill="#E0BE53" />
                        <text x="443" y="130" fill="#09090B">tower · 0.94</text>

                        <rect x="190" y="182" width="94" height="20" rx="3" fill="#E0BE53" />
                        <text x="197" y="196" fill="#09090B">hall · 0.91</text>

                        <rect x="562" y="216" width="104" height="20" rx="3" fill="#2B8FD4" />
                        <text x="569" y="230" fill="#FAFAFA">block · 0.89</text>
                      </g>
                    </>
                  )}
                </svg>

                {/* Atmospheric haze input overlay clipped to split */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    clipPath: `inset(0 ${100 - split}% 0 0)`,
                    background:
                      "linear-gradient(180deg, rgba(214,224,234,0.88) 0%, rgba(196,208,220,0.82) 60%, rgba(178,192,206,0.78) 100%)",
                    backdropFilter: "blur(4px)",
                  }}
                  aria-hidden="true"
                />

                {/* Corner labels */}
                <span className="pointer-events-none absolute top-3 left-3 rounded bg-white/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#09090B]">
                  Hazy Input
                </span>
                <span className="pointer-events-none absolute top-3 right-3 rounded bg-[#09090B]/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#E0BE53] ring-1 ring-[#E0BE53]/40">
                  Dehazed + Classified
                </span>

                {/* Drag divider & handle */}
                <div
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#E0BE53]"
                  style={{ left: `${split}%` }}
                  aria-hidden="true"
                >
                  <div className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#09090B] bg-[#E0BE53] text-[#09090B] shadow-lg">
                    <MoveHorizontal className="h-5 w-5" strokeWidth={2} />
                  </div>
                </div>

                {/* Accessible interactive range input */}
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={split}
                  onChange={(e) => setSplit(Number(e.target.value))}
                  aria-label="Compare hazy input with dehazed and classified view"
                  className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 focus-visible:opacity-100"
                />
              </div>

              {/* Slider control readout footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0E0E12] px-5 py-3 font-mono text-xs">
                <span className="text-[#8B8B96]">
                  Drag handle to inspect atmospheric restoration
                </span>
                <span className="font-semibold tabular-nums text-[#E0BE53]">
                  Clear view: {split}%
                </span>
              </div>
            </div>

            {/* Track 01 Copy & Pipeline */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-medium text-[#2B8FD4]">
                  {trackOne.subtitle}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#C4C4CC]">
                  {trackOne.shortDescription}
                </p>

                {trackOne.pipeline && (
                  <div className="mt-6 space-y-2.5">
                    <p className="font-mono text-xs text-[#8B8B96]">
                      Expected pipeline
                    </p>
                    {trackOne.pipeline.map((node, i) => (
                      <div
                        key={node.step}
                        className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#09090B] px-4 py-2.5"
                      >
                        <span className="font-mono text-xs font-bold tabular-nums text-[#E0BE53]">
                          {node.step}
                        </span>
                        <span className="flex-1 text-sm font-medium text-[#FAFAFA]">
                          {node.label}
                        </span>
                        {i < trackOne.pipeline!.length - 1 && (
                          <ArrowRight
                            className="h-4 w-4 text-[#8B8B96]"
                            strokeWidth={1.5}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex flex-wrap gap-2">
                  {trackOne.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-[#C4C4CC]"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2.5 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#8B8B96]">
                {!revealed && trackOne.isLocked ? (
                  <Lock
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E0BE53]"
                    strokeWidth={1.75}
                  />
                ) : (
                  <Unlock
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22C55E]"
                    strokeWidth={1.75}
                  />
                )}
                <span>{trackOne.problemStatementNote}</span>
              </div>
            </div>
          </div>
        </motion.article>

        {/* TRACK 02 — Stark Monolith TBA Card */}
        <motion.article
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
          className="mt-6 flex flex-col justify-between gap-6 rounded-2xl border border-dashed border-white/25 bg-[#111115]/70 p-6 sm:p-8 lg:flex-row lg:items-center"
        >
          <div className="flex max-w-2xl items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#09090B] text-[#8B8B96]">
              <TrackTwoIcon className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div>
              <div className="font-mono text-xs font-semibold text-[#8B8B96]">
                {trackTwo.code} · Under Finalization
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#FAFAFA]">
                {trackTwo.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                {trackTwo.shortDescription}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 rounded-md border border-white/15 bg-[#09090B] px-4 py-2.5 font-mono text-xs font-semibold text-[#E0BE53]">
            <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />
            Official Brief TBA
          </div>
        </motion.article>
      </div>
    </section>
  );
}
