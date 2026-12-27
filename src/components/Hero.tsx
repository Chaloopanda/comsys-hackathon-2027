"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MoveHorizontal } from "lucide-react";
import {
  eventMeta,
  getPrimaryRegistrationUrl,
  isCountdownActive,
} from "@/config/hackathon";

interface HeroProps {
  onOpenNotify: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function calculateTimeLeft(targetISO: string): TimeLeft {
  const diff = Date.parse(targetISO) - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isLive: false,
  };
}

export function Hero({ onOpenNotify }: HeroProps) {
  const registrationUrl = getPrimaryRegistrationUrl();
  const countdownEnabled = isCountdownActive();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [split, setSplit] = useState(52);

  useEffect(() => {
    if (!countdownEnabled || !eventMeta.targetDateISO) return;
    const target = eventMeta.targetDateISO;
    const tick = () => setTimeLeft(calculateTimeLeft(target));
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [countdownEnabled]);

  const metaItems = [
    { label: "Dates", value: eventMeta.dateDisplay },
    { label: "Venue", value: eventMeta.venueShort },
    { label: "Team size", value: eventMeta.teamSizeShort },
    { label: "Format", value: eventMeta.modeShort },
  ];

  return (
    <section
      id="top"
      className="border-b border-[#0c1f30]/8 bg-[#f6f8fa] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="text-sm font-medium text-[#0b5b8a]"
            >
              COMSYS Educational Trust, Kolkata
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04, ease: EASE }}
              className="mt-4 font-display text-4xl font-normal leading-[1.05] tracking-[-0.03em] text-[#0c1f30] sm:text-6xl"
            >
              COMSYS Hackathon 2027
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
              className="mt-5 max-w-xl text-lg leading-[1.55] text-[#415262]"
            >
              An academic computing hackathon built around reproducible machine
              learning — featuring a two-stage image dehazing and classification
              track alongside a second track under finalization.
            </motion.p>

            {/* Primary & secondary action only */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.14, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              {registrationUrl ? (
                <a
                  href={registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#0c1f30] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0b5b8a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5b8a]"
                >
                  Register team
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenNotify}
                  className="inline-flex h-12 cursor-pointer items-center rounded-lg bg-[#0c1f30] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0b5b8a] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5b8a]"
                >
                  Get launch alerts
                </button>
              )}

              <a
                href="#tracks"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-[#0c1f30]/14 bg-white px-5 text-sm font-medium text-[#0c1f30] transition-colors duration-150 hover:border-[#0c1f30]/30 hover:bg-[#eef2f6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5b8a]"
              >
                Explore tracks
                <ArrowRight className="h-4 w-4 text-[#5d6e7e]" strokeWidth={1.5} />
              </a>
            </motion.div>

            {/* Hairline metadata grid */}
            <motion.dl
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2, ease: EASE }}
              className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#0c1f30]/10 pt-6 sm:grid-cols-4"
            >
              {metaItems.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs text-[#5d6e7e]">{item.label}</dt>
                  <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-[#0c1f30]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Right signature visual: Interactive Dehaze -> Classify specimen OR live countdown */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            className="lg:col-span-6"
          >
            {countdownEnabled && timeLeft ? (
              <div className="editorial-card rounded-2xl p-6 sm:p-8">
                <p className="text-xs font-medium text-[#0b5b8a]">
                  {timeLeft.isLive ? "Competition live" : "Countdown to opening"}
                </p>
                <h2 className="mt-2 font-display text-2xl font-normal text-[#0c1f30]">
                  {eventMeta.dateDisplay}
                </h2>
                {!timeLeft.isLive && (
                  <div className="mt-6 grid grid-cols-4 gap-3">
                    {[
                      { label: "Days", value: timeLeft.days },
                      { label: "Hours", value: timeLeft.hours },
                      { label: "Minutes", value: timeLeft.minutes },
                      { label: "Seconds", value: timeLeft.seconds },
                    ].map((unit) => (
                      <div
                        key={unit.label}
                        className="rounded-xl border border-[#0c1f30]/8 bg-[#f6f8fa] px-3 py-4 text-center"
                      >
                        <div className="font-mono text-3xl font-medium tabular-nums text-[#0c1f30]">
                          {String(unit.value).padStart(2, "0")}
                        </div>
                        <div className="mt-1 text-xs text-[#5d6e7e]">
                          {unit.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <DehazeSpecimen split={split} onSplitChange={setSplit} />
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * Signature hero visual grounded in Track 01 (Image Dehazing -> Classification).
 * Clean vector architectural skyline showing atmospheric scattering lifted into
 * crisp structural contrast via an interactive comparison slider.
 */
function DehazeSpecimen({
  split,
  onSplitChange,
}: {
  split: number;
  onSplitChange: (value: number) => void;
}) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[#0c1f30]/12 bg-white shadow-[0_8px_24px_rgba(12,31,48,0.06)]">
      {/* Calm top caption bar */}
      <div className="flex items-center justify-between border-b border-[#0c1f30]/8 px-5 py-3 text-xs">
        <span className="font-medium text-[#0c1f30]">
          Track 01 specimen — Dehaze to classify
        </span>
        <span className="font-mono tabular-nums text-[#5d6e7e]">
          Illustrative preview
        </span>
      </div>

      {/* Interactive split optical canvas */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c1f30]">
        {/* Restored / Dehazed layer (full canvas underneath) */}
        <svg
          viewBox="0 0 800 500"
          className="h-full w-full"
          role="img"
          aria-label="Architectural skyline demonstrating atmospheric haze removal"
        >
          <defs>
            <linearGradient id="skyClear" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f3452" />
              <stop offset="58%" stopColor="#2c6f9b" />
              <stop offset="100%" stopColor="#a7c8dc" />
            </linearGradient>
            <linearGradient id="waterClear" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1c4c70" />
              <stop offset="100%" stopColor="#0c2336" />
            </linearGradient>
          </defs>

          {/* Clear sky */}
          <rect width="800" height="360" fill="url(#skyClear)" />

          {/* Sun disk */}
          <circle cx="620" cy="112" r="34" fill="#f3e2ac" opacity="0.92" />

          {/* Distant hills */}
          <path
            d="M0 320 Q120 250 260 295 T560 278 T800 260 L800 360 L0 360 Z"
            fill="#1e4969"
          />

          {/* Mid-ground academic hall & bridge silhouette */}
          <path
            d="M0 340 L60 340 L60 275 L100 245 L140 275 L140 340 L205 340 L205 220 L275 220 L275 340 L315 340 L315 262 L355 240 L395 262 L395 340 L450 340 L450 185 L476 155 L502 185 L502 340 L570 340 L570 252 L650 252 L650 340 L720 340 L720 278 L770 278 L770 340 L800 340 L800 360 L0 360 Z"
            fill="#0d263b"
          />

          {/* Structural window accents */}
          <g fill="#d4b457" opacity="0.82">
            <rect x="223" y="244" width="10" height="16" rx="1" />
            <rect x="247" y="244" width="10" height="16" rx="1" />
            <rect x="223" y="274" width="10" height="16" rx="1" />
            <rect x="247" y="274" width="10" height="16" rx="1" />
            <rect x="466" y="205" width="20" height="18" rx="1" />
            <rect x="466" y="240" width="20" height="18" rx="1" />
            <rect x="590" y="274" width="12" height="14" rx="1" />
            <rect x="618" y="274" width="12" height="14" rx="1" />
          </g>

          {/* Subtle detection bounding boxes representing downstream classification */}
          <g stroke="#d4b457" strokeWidth="1.75" fill="none" strokeDasharray="6 4">
            <rect x="438" y="148" width="76" height="196" rx="3" />
            <rect x="195" y="210" width="90" height="134" rx="3" />
          </g>
          <g fontFamily="JetBrains Mono, monospace" fontSize="11">
            <rect x="438" y="128" width="92" height="18" rx="3" fill="#0c1f30" />
            <text x="444" y="141" fill="#f3e2ac">tower · 0.94</text>
            <rect x="195" y="190" width="84" height="18" rx="3" fill="#0c1f30" />
            <text x="201" y="203" fill="#f3e2ac">hall · 0.91</text>
          </g>

          {/* Calm reflection water */}
          <rect y="360" width="800" height="140" fill="url(#waterClear)" />
          <g fill="#a7c8dc" opacity="0.22">
            <rect x="180" y="388" width="140" height="2" rx="1" />
            <rect x="420" y="408" width="160" height="2" rx="1" />
            <rect x="580" y="382" width="96" height="2" rx="1" />
            <rect x="260" y="434" width="120" height="2" rx="1" />
          </g>
        </svg>

        {/* Hazy input overlay clipped to slider position */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            clipPath: `inset(0 ${100 - split}% 0 0)`,
            background:
              "linear-gradient(180deg, rgba(226,233,240,0.82) 0%, rgba(208,218,227,0.74) 65%, rgba(190,202,213,0.68) 100%)",
            backdropFilter: "blur(3px)",
          }}
          aria-hidden="true"
        />

        {/* Corner state labels */}
        <span className="pointer-events-none absolute top-3 left-3 rounded-md bg-white/90 px-2.5 py-1 font-mono text-xs text-[#0c1f30]">
          Hazy input
        </span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-md bg-[#0c1f30]/88 px-2.5 py-1 font-mono text-xs text-white">
          Dehazed + classified
        </span>

        {/* Split divider line & handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-px bg-white"
          style={{ left: `${split}%` }}
          aria-hidden="true"
        >
          <div className="absolute top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#0c1f30]/15 bg-white text-[#0c1f30] shadow-md">
            <MoveHorizontal className="h-4 w-4" strokeWidth={1.5} />
          </div>
        </div>

        {/* Accessible range input spanning the entire visual */}
        <input
          type="range"
          min={8}
          max={92}
          value={split}
          onChange={(e) => onSplitChange(Number(e.target.value))}
          aria-label="Compare hazy input with dehazed and classified view"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 focus-visible:opacity-100"
        />
      </div>

      {/* Quiet bottom telemetry strip */}
      <figcaption className="grid grid-cols-3 divide-x divide-[#0c1f30]/8 border-t border-[#0c1f30]/8 bg-[#fafbfc] px-2 py-3 text-center">
        <div className="px-2">
          <div className="text-xs text-[#5d6e7e]">Stage 1</div>
          <div className="mt-0.5 text-sm font-medium text-[#0c1f30]">
            Image dehazing
          </div>
        </div>
        <div className="px-2">
          <div className="text-xs text-[#5d6e7e]">Stage 2</div>
          <div className="mt-0.5 text-sm font-medium text-[#0c1f30]">
            Classification
          </div>
        </div>
        <div className="px-2">
          <div className="text-xs text-[#5d6e7e]">Drag split</div>
          <div className="mt-0.5 font-mono text-sm font-medium tabular-nums text-[#0b5b8a]">
            {split}% clear
          </div>
        </div>
      </figcaption>
    </figure>
  );
}
