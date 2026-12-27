"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  HelpCircle,
  Lock,
  MoveHorizontal,
  Pause,
  Play,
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
  const [autoSweep, setAutoSweep] = useState(false);

  useEffect(() => {
    if (!autoSweep) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      const pct = 50 + Math.sin(elapsed * 1.15) * 38;
      setSplit(Math.round(pct));
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [autoSweep]);

  const trackOne = tracks[0];
  const trackTwo = tracks[1];
  const TrackOneIcon = iconMap[trackOne.icon];
  const TrackTwoIcon = iconMap[trackTwo.icon];

  return (
    <section id="tracks" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="Competition Tracks"
          title="Two tracks. Live interactive vision showcase."
          description="Drag the split slider right inside Track 01 (or press Auto-Sweep) to watch hazy frames restored before downstream classification. Track 02 unlocks once finalized."
        />

        {/* TRACK 01 — Liquid Glass + Riso Offset Feature Stage */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="liquid-glass-riso mt-12 overflow-hidden rounded-3xl"
        >
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 px-6 py-4 sm:px-8">
            <div className="flex items-center gap-3.5">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFCC00] text-[#00060D]"
                style={{ boxShadow: "3px 3px 0 rgba(42, 63, 229, 0.9)" }}
              >
                <TrackOneIcon className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <div>
                <div className="font-mono text-xs font-bold text-[#E0BE53]">
                  {trackOne.code} · Confirmed Domain
                </div>
                <h3 className="font-display text-xl font-bold text-[#F1F7FC] sm:text-2xl">
                  {trackOne.title}
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setAutoSweep((prev) => !prev)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold backdrop-blur-md transition-colors ${
                  autoSweep
                    ? "border-[#38BDF8] bg-[#0088CC]/30 text-[#F1F7FC]"
                    : "border-white/20 bg-[#011523]/55 text-[#C3DAE8] hover:text-white"
                }`}
              >
                {autoSweep ? (
                  <Pause className="h-3.5 w-3.5" strokeWidth={2} />
                ) : (
                  <Play className="h-3.5 w-3.5" strokeWidth={2} />
                )}
                {autoSweep ? "Stop Sweep" : "Auto-Sweep"}
              </button>

              <button
                type="button"
                onClick={() => setShowBoxes((prev) => !prev)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold backdrop-blur-md transition-colors ${
                  showBoxes
                    ? "border-[#E0BE53]/70 bg-[#E0BE53]/20 text-[#E0BE53]"
                    : "border-white/20 bg-[#011523]/55 text-[#C3DAE8] hover:text-white"
                }`}
              >
                <Scan className="h-3.5 w-3.5" strokeWidth={2} />
                {showBoxes ? "Detections: On" : "Detections: Off"}
              </button>
            </div>
          </div>

          <div className="grid gap-0 lg:grid-cols-12">
            {/* Interactive Slider */}
            <div className="relative border-b border-white/15 bg-[#010E18] lg:col-span-7 lg:border-r lg:border-b-0">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <svg
                  viewBox="0 0 800 500"
                  className="h-full w-full"
                  role="img"
                  aria-label="Interactive architectural skyline demonstrating atmospheric haze removal and downstream classification"
                >
                  <defs>
                    <linearGradient id="skyRiso" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#01233D" />
                      <stop offset="52%" stopColor="#0088CC" />
                      <stop offset="100%" stopColor="#8FD2F0" />
                    </linearGradient>
                    <linearGradient id="waterRiso" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#034972" />
                      <stop offset="100%" stopColor="#011523" />
                    </linearGradient>
                  </defs>

                  <rect width="800" height="360" fill="url(#skyRiso)" />
                  <circle cx="628" cy="108" r="40" fill="#F0D57C" opacity="0.96" />

                  <path
                    d="M0 322 Q130 245 270 296 T560 274 T800 255 L800 360 L0 360 Z"
                    fill="#043A5E"
                  />

                  <path
                    d="M0 340 L56 340 L56 270 L98 238 L140 270 L140 340 L200 340 L200 214 L282 214 L282 340 L318 340 L318 258 L360 236 L402 258 L402 340 L448 340 L448 178 L478 144 L508 178 L508 340 L572 340 L572 248 L656 248 L656 340 L724 340 L724 274 L772 274 L772 340 L800 340 L800 360 L0 360 Z"
                    fill="#011523"
                  />

                  <g fill="#E0BE53" opacity="0.95">
                    <rect x="220" y="238" width="12" height="18" rx="1" />
                    <rect x="248" y="238" width="12" height="18" rx="1" />
                    <rect x="220" y="272" width="12" height="18" rx="1" />
                    <rect x="248" y="272" width="12" height="18" rx="1" />
                    <rect x="466" y="198" width="24" height="20" rx="1" />
                    <rect x="466" y="236" width="24" height="20" rx="1" />
                    <rect x="594" y="270" width="14" height="16" rx="1" />
                    <rect x="622" y="270" width="14" height="16" rx="1" />
                  </g>

                  <rect y="360" width="800" height="140" fill="url(#waterRiso)" />
                  <g fill="#E0BE53" opacity="0.24">
                    <rect x="220" y="388" width="40" height="2.5" rx="1" />
                    <rect x="466" y="394" width="26" height="2.5" rx="1" />
                    <rect x="462" y="418" width="34" height="2.5" rx="1" />
                    <rect x="594" y="404" width="42" height="2.5" rx="1" />
                  </g>

                  {showBoxes && (
                    <>
                      <g
                        stroke="#E0BE53"
                        strokeWidth="2.2"
                        fill="none"
                        strokeDasharray="7 4"
                      >
                        <rect x="436" y="138" width="84" height="206" rx="4" />
                        <rect x="190" y="204" width="102" height="140" rx="4" />
                        <rect x="562" y="238" width="104" height="106" rx="4" />
                      </g>
                      <g fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif" fontSize="11" fontWeight="700">
                        <rect x="436" y="114" width="106" height="21" rx="4" fill="#FFCC00" />
                        <text x="444" y="129" fill="#00060D">tower · 0.94</text>

                        <rect x="190" y="180" width="98" height="21" rx="4" fill="#FFCC00" />
                        <text x="198" y="195" fill="#00060D">hall · 0.91</text>

                        <rect x="562" y="214" width="108" height="21" rx="4" fill="#2A3FE5" />
                        <text x="570" y="229" fill="#FAFAFA">block · 0.89</text>
                      </g>
                    </>
                  )}
                </svg>

                {/* Atmospheric haze overlay */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    clipPath: `inset(0 ${100 - split}% 0 0)`,
                    background:
                      "linear-gradient(180deg, rgba(214,230,242,0.88) 0%, rgba(190,212,228,0.82) 60%, rgba(172,196,214,0.78) 100%)",
                    backdropFilter: "blur(5px)",
                  }}
                  aria-hidden="true"
                />

                <span className="pointer-events-none absolute top-3 left-3 rounded-lg border border-white/60 bg-white/85 px-2.5 py-1 font-mono text-[11px] font-bold text-[#011523] backdrop-blur-md">
                  Hazy Input
                </span>
                <span className="pointer-events-none absolute top-3 right-3 rounded-lg border border-[#E0BE53]/50 bg-[#011523]/80 px-2.5 py-1 font-mono text-[11px] font-bold text-[#E0BE53] backdrop-blur-md">
                  Dehazed + Classified
                </span>

                {/* Split line & Riso offset handle */}
                <div
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#E0BE53]"
                  style={{ left: `${split}%` }}
                  aria-hidden="true"
                >
                  <div
                    className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#00060D] bg-[#FFCC00] text-[#00060D]"
                    style={{ boxShadow: "3px 3px 0 rgba(42, 63, 229, 0.95)" }}
                  >
                    <MoveHorizontal className="h-5 w-5" strokeWidth={2.2} />
                  </div>
                </div>

                <input
                  type="range"
                  min={5}
                  max={95}
                  value={split}
                  onChange={(e) => {
                    setAutoSweep(false);
                    setSplit(Number(e.target.value));
                  }}
                  aria-label="Compare hazy input with dehazed and classified view"
                  className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 focus-visible:opacity-100"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 bg-[#011523]/80 px-5 py-3 font-mono text-xs backdrop-blur-md">
                <span className="text-[#9EB8CC]">
                  Drag slider or run Auto-Sweep to preview restoration
                </span>
                <span className="font-bold tabular-nums text-[#E0BE53]">
                  Clear view: {split}%
                </span>
              </div>
            </div>

            {/* Track 01 Copy & Pipeline */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-semibold text-[#38BDF8]">
                  {trackOne.subtitle}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#D0E2EE]">
                  {trackOne.shortDescription}
                </p>

                {trackOne.pipeline && (
                  <div className="mt-6 space-y-2.5">
                    <p className="font-mono text-xs text-[#9EB8CC]">
                      Expected Pipeline
                    </p>
                    {trackOne.pipeline.map((node, i) => (
                      <div
                        key={node.step}
                        className="flex items-center gap-3 rounded-xl border border-white/15 bg-[#011523]/55 px-4 py-2.5 backdrop-blur-md"
                      >
                        <span className="font-mono text-xs font-bold tabular-nums text-[#E0BE53]">
                          {node.step}
                        </span>
                        <span className="flex-1 text-sm font-semibold text-[#F1F7FC]">
                          {node.label}
                        </span>
                        {i < trackOne.pipeline!.length - 1 && (
                          <ArrowRight
                            className="h-4 w-4 text-[#38BDF8]"
                            strokeWidth={1.75}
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
                      className="rounded-lg border border-[#38BDF8]/30 bg-[#0088CC]/15 px-2.5 py-1 font-mono text-xs text-[#E1F3FC]"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2.5 border-t border-white/15 pt-4 text-xs leading-relaxed text-[#9EB8CC]">
                {!revealed && trackOne.isLocked ? (
                  <Lock
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E0BE53]"
                    strokeWidth={2}
                  />
                ) : (
                  <Unlock
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4ADE80]"
                    strokeWidth={2}
                  />
                )}
                <span>{trackOne.problemStatementNote}</span>
              </div>
            </div>
          </div>
        </motion.article>

        {/* TRACK 02 — Liquid Glass TBA Card */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
          className="liquid-card mt-8 flex flex-col justify-between gap-6 rounded-3xl border-dashed border-[#38BDF8]/40 p-6 sm:p-8 lg:flex-row lg:items-center"
        >
          <div className="flex max-w-2xl items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/40 bg-[#0088CC]/20 text-[#38BDF8]">
              <TrackTwoIcon className="h-6 w-6" strokeWidth={1.75} />
            </span>
            <div>
              <div className="font-mono text-xs font-bold text-[#38BDF8]">
                {trackTwo.code} · Under Finalization
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#F1F7FC]">
                {trackTwo.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B6CADB]">
                {trackTwo.shortDescription}
              </p>
            </div>
          </div>

          <div
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#E0BE53]/50 bg-[#E0BE53]/15 px-4 py-2.5 font-mono text-xs font-bold text-[#E0BE53]"
            style={{ boxShadow: "3px 3px 0 rgba(0, 136, 204, 0.45)" }}
          >
            <Lock className="h-3.5 w-3.5" strokeWidth={2} />
            Official Brief TBA
          </div>
        </motion.article>
      </div>
    </section>
  );
}
