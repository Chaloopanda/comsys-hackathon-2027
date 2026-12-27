"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Radio, Waves } from "lucide-react";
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
  "TRACK 01 · DEHAZE → CLASSIFY",
  "TRACK 02 · ANNOUNCING SOON",
  "COMSYS EDUCATIONAL TRUST",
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
    { label: "Team size", value: eventMeta.teamSizeShort },
    { label: "Format", value: eventMeta.modeShort },
  ];

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-120px)] flex-col justify-between overflow-hidden pt-10"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column — Monumental Riso display type */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#E0BE53]/40 bg-[#042238]/65 px-4 py-1.5 font-mono text-xs backdrop-blur-xl"
              style={{ boxShadow: "3px 3px 0 rgba(0, 136, 204, 0.5)" }}
            >
              <Radio className="h-3.5 w-3.5 text-[#E0BE53]" strokeWidth={2} />
              <span className="font-semibold text-[#E0BE53]">2027 Edition</span>
              <span className="text-white/30">·</span>
              <span className="text-[#C3DAE8]">COMSYS Educational Trust</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
              className="riso-offset-title font-display text-5xl font-bold leading-[0.95] tracking-[-0.04em] text-[#F1F7FC] sm:text-7xl lg:text-[5.4rem]"
            >
              <span className="block">COMSYS</span>
              <span className="block text-[#E0BE53]">HACKATHON</span>
              <span className="block text-[#F1F7FC]">
                2027<span className="text-[#38BDF8]">_</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#C3DAE8] sm:text-lg"
            >
              {eventMeta.motto}. Research-grade machine learning, real optical
              restoration benchmarks, and live jury defense — anchored by{" "}
              <span className="font-semibold text-[#F1F7FC]">
                Track 01: Image Dehazing to Classification
              </span>
              .
            </motion.p>

            {/* Tactile Riso + Liquid Glass CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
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
                  Register Team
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
                <ArrowDownRight className="h-4 w-4 text-[#E0BE53]" strokeWidth={2} />
              </a>
            </motion.div>
          </div>

          {/* Right column — Floating Liquid Glass Riso Status / Countdown Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE }}
            className="lg:col-span-5"
          >
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 6.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="liquid-glass-riso rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-4 font-mono text-xs">
                <span className="inline-flex items-center gap-2 font-semibold text-[#E0BE53]">
                  <Waves className="h-4 w-4 text-[#38BDF8]" strokeWidth={1.75} />
                  LIVE EDITION DOSSIER
                </span>
                <span className="rounded-md border border-[#38BDF8]/35 bg-[#0088CC]/20 px-2 py-0.5 text-[10px] font-bold text-[#38BDF8]">
                  COMSYS-27
                </span>
              </div>

              <div className="mt-5">
                {countdownEnabled && timeLeft ? (
                  <div>
                    <p className="font-mono text-xs text-[#9EB8CC]">
                      {timeLeft.isLive ? "Competition Live" : "Launching In"}
                    </p>
                    <div className="mt-3 grid grid-cols-4 gap-2.5">
                      {[
                        { label: "D", value: timeLeft.days },
                        { label: "H", value: timeLeft.hours },
                        { label: "M", value: timeLeft.minutes },
                        { label: "S", value: timeLeft.seconds },
                      ].map((unit) => (
                        <div
                          key={unit.label}
                          className="rounded-xl border border-white/15 bg-[#011523]/70 py-3 text-center"
                        >
                          <div className="font-mono text-2xl font-bold tabular-nums text-[#F1F7FC]">
                            {String(unit.value).padStart(2, "0")}
                          </div>
                          <div className="mt-0.5 font-mono text-[10px] text-[#9EB8CC]">
                            {unit.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5 font-mono text-xs">
                    <DossierRow
                      label="track_01"
                      value="DEHAZE → CLASSIFY"
                      tone="gold"
                    />
                    <DossierRow
                      label="track_02"
                      value="UNDER REVIEW (TBA)"
                      tone="sky"
                    />
                    <DossierRow
                      label="prize_pool"
                      value={featureFlags.prizesRevealed ? "ANNOUNCED" : "PENDING"}
                      tone="sky"
                    />
                    <DossierRow
                      label="registration"
                      value={registrationUrl ? "OPEN NOW" : "OPENING SOON"}
                      tone={registrationUrl ? "gold" : "sky"}
                    />
                  </div>
                )}

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-5">
                  {metaItems.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/10 bg-[#011523]/45 px-3.5 py-2.5"
                    >
                      <div className="font-mono text-[10px] text-[#9EB8CC]">
                        {item.label}
                      </div>
                      <div className="mt-0.5 text-sm font-bold text-[#F1F7FC]">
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

      {/* Two-color Riso Marquee Band */}
      <div
        className="mt-6 overflow-hidden border-y border-white/15 bg-[#E0BE53] py-3 text-[#011523]"
        aria-hidden="true"
      >
        <div className="marquee-track">
          {[...tickerItems, ...tickerItems].map((text, idx) => (
            <span
              key={`${text}-${idx}`}
              className="mx-7 inline-flex items-center gap-7 font-mono text-xs font-bold tracking-[0.06em]"
            >
              {text}
              <span className="h-2 w-2 rounded-full bg-[#0088CC]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function DossierRow({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "gold" | "sky";
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#011523]/55 px-3.5 py-2.5">
      <span className="text-[#9EB8CC]">{label}</span>
      <span
        className={`rounded px-2 py-0.5 font-bold ${
          tone === "gold"
            ? "bg-[#E0BE53]/20 text-[#E0BE53] ring-1 ring-[#E0BE53]/40"
            : "bg-[#0088CC]/20 text-[#38BDF8] ring-1 ring-[#38BDF8]/35"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
