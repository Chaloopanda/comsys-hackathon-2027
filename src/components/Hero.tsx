"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Radio } from "lucide-react";
import {
  eventMeta,
  featureFlags,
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

const tickerItems = [
  "COMSYS HACKATHON 2027",
  "ALWAYS AHEAD IN TECHNOLOGY",
  "TRACK 01: DEHAZE → CLASSIFY",
  "TRACK 02: TBA",
  "READY PLAYER ONE",
  "DATES TBA · 2027",
];

export function Hero({ onOpenNotify }: HeroProps) {
  const registrationUrl = getPrimaryRegistrationUrl();
  const countdownEnabled = isCountdownActive();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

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
    { label: "Team Size", value: eventMeta.teamSizeShort },
    { label: "Format", value: eventMeta.modeShort },
  ];

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-120px)] flex-col justify-between overflow-hidden pt-10"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border-2 border-dotted border-[#FFCC00]/65 bg-[#011523]/75 px-4 py-1.5 text-xs font-semibold backdrop-blur-xl"
            >
              <Radio className="h-3.5 w-3.5 text-[#FFCC00]" strokeWidth={2.2} />
              <span className="text-[#FFCC00]">2027 Edition</span>
              <span className="text-white/30">•</span>
              <span className="text-[#C3DAE8]">COMSYS Educational Trust</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
              className="riso-offset-title text-5xl font-bold leading-[0.98] tracking-[-0.04em] text-[#FAFAFA] sm:text-7xl lg:text-[5.2rem]"
            >
              <span className="block">COMSYS</span>
              <span className="block text-[#FFCC00]">HACKATHON</span>
              <span className="flex items-center gap-4 text-[#FAFAFA]">
                <span>2027</span>
                {/* Subtle animated Pac-Man pellet motif */}
                <span className="inline-flex items-center gap-2.5" aria-hidden="true">
                  <svg width="36" height="36" viewBox="0 0 40 40" className="sm:h-11 sm:w-11">
                    <path
                      d="M20 20 L36 10 A18 18 0 1 0 36 30 Z"
                      fill="#FFCC00"
                    />
                    <circle cx="19" cy="11" r="2.2" fill="#00060D" />
                  </svg>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FAFAFA]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F4B9B0]" />
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#C3DAE8] sm:text-lg"
            >
              {eventMeta.motto}. Research-grade machine learning, live optical
              restoration benchmarks, and jury defense — anchored by{" "}
              <span className="font-semibold text-[#FAFAFA]">
                Track 01: Image Dehazing to Classification
              </span>
              .
            </motion.p>

            {/* Arcade CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              {registrationUrl ? (
                <a
                  href={registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-riso-gold inline-flex h-12 items-center gap-2 rounded-xl px-6 text-sm"
                >
                  Start / Register
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenNotify}
                  className="btn-riso-gold inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl px-6 text-sm"
                >
                  Get Launch Alerts
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                </button>
              )}

              <a
                href="#tracks"
                className="btn-liquid-glass inline-flex h-12 items-center gap-2 rounded-xl px-6 text-sm font-semibold"
              >
                Try Track 01 Slider
                <ArrowDownRight className="h-4 w-4 text-[#FFCC00]" strokeWidth={2} />
              </a>
            </motion.div>
          </div>

          {/* Right column — Floating Arcade HUD Scoreboard / Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
            className="lg:col-span-5"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="liquid-glass-riso rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-center justify-between border-b-2 border-dotted border-[#2A3FE5]/60 pb-4 text-xs font-semibold">
                <span className="inline-flex items-center gap-2 text-[#FFCC00]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFCC00]" />
                  Edition Status Board
                </span>
                <span className="rounded-md border border-[#38BDF8]/40 bg-[#2A3FE5]/25 px-2.5 py-0.5 tabular-nums text-[#38BDF8]">
                  HI-SCORE &apos;27
                </span>
              </div>

              <div className="mt-5">
                {countdownEnabled && timeLeft ? (
                  <div>
                    <p className="text-xs font-medium text-[#9EB8CC]">
                      {timeLeft.isLive ? "Competition Live" : "Launching In"}
                    </p>
                    <div className="mt-3 grid grid-cols-4 gap-2.5">
                      {[
                        { label: "Days", value: timeLeft.days },
                        { label: "Hours", value: timeLeft.hours },
                        { label: "Min", value: timeLeft.minutes },
                        { label: "Sec", value: timeLeft.seconds },
                      ].map((unit) => (
                        <div
                          key={unit.label}
                          className="rounded-xl border-2 border-dotted border-[#38BDF8]/35 bg-[#00060D]/70 py-3 text-center"
                        >
                          <div className="text-2xl font-bold tabular-nums text-[#FAFAFA]">
                            {String(unit.value).padStart(2, "0")}
                          </div>
                          <div className="mt-0.5 text-[11px] text-[#9EB8CC]">
                            {unit.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5 text-sm">
                    <HudRow label="Track 01" value="Dehaze → Classify" tone="gold" />
                    <HudRow label="Track 02" value="Under Review (TBA)" tone="sky" />
                    <HudRow
                      label="Prize Pool"
                      value={featureFlags.prizesRevealed ? "Announced" : "Pending"}
                      tone="peach"
                    />
                    <HudRow
                      label="Registration"
                      value={registrationUrl ? "Open Now" : "Opening Soon"}
                      tone={registrationUrl ? "gold" : "sky"}
                    />
                  </div>
                )}

                <div className="mt-6 grid grid-cols-2 gap-3 border-t-2 border-dotted border-[#2A3FE5]/60 pt-5">
                  {metaItems.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-[#38BDF8]/20 bg-[#00060D]/60 px-3.5 py-2.5"
                    >
                      <div className="text-[11px] font-medium text-[#9EB8CC]">
                        {item.label}
                      </div>
                      <div className="mt-0.5 text-sm font-bold tabular-nums text-[#FAFAFA]">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Dotted Pellet Marquee Band */}
      <div
        className="mt-6 overflow-hidden border-y-2 border-dotted border-[#FFCC00] bg-[#011523]/85 py-3 text-[#FAFAFA] backdrop-blur-md"
        aria-hidden="true"
      >
        <div className="marquee-track">
          {[...tickerItems, ...tickerItems].map((text, idx) => (
            <span
              key={`${text}-${idx}`}
              className="mx-7 inline-flex items-center gap-7 text-xs font-bold tracking-[0.04em]"
            >
              {text}
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFCC00]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function HudRow({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "gold" | "sky" | "peach";
}) {
  const toneClass =
    tone === "gold"
      ? "bg-[#FFCC00]/15 text-[#FFCC00] border-[#FFCC00]/45"
      : tone === "peach"
        ? "bg-[#F4B9B0]/15 text-[#F4B9B0] border-[#F4B9B0]/40"
        : "bg-[#2A3FE5]/25 text-[#38BDF8] border-[#38BDF8]/40";

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#38BDF8]/20 bg-[#00060D]/60 px-3.5 py-2.5">
      <span className="font-medium text-[#9EB8CC]">{label}</span>
      <span className={`rounded-md border px-2 py-0.5 text-xs font-bold ${toneClass}`}>
        {value}
      </span>
    </div>
  );
}
