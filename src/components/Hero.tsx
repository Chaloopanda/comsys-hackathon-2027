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
  "COMSYS Hackathon 2027",
  "Always Ahead in Technology",
  "Track 01 · ML / DL Dehaze → Classify",
  "Track 02 · Announcement Pending",
  "COMSYS Educational Trust · Kolkata",
  "Dates TBA · 2027",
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
      className="relative flex min-h-[calc(100svh-96px)] flex-col justify-between overflow-hidden border-b border-white/10 bg-[#09090B]"
    >
      {/* Subtle architectural grid lines */}
      <div
        className="pointer-events-none absolute inset-0 hero-lines"
        aria-hidden="true"
      />

      {/* Giant dramatic ghost numeral */}
      <div
        className="pointer-events-none absolute -right-8 top-6 select-none font-display text-[18rem] font-black leading-none tracking-[-0.06em] text-white/[0.03] sm:text-[26rem] lg:text-[34rem]"
        aria-hidden="true"
      >
        27
      </div>

      {/* Main hero stage */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid w-full items-end gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Monumental display typography */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mb-6 flex flex-wrap items-center gap-3 font-mono text-xs text-[#C4C4CC]"
            >
              <span className="inline-flex items-center gap-2 rounded-md border border-[#E0BE53]/40 bg-[#E0BE53]/10 px-3 py-1 font-medium text-[#E0BE53]">
                <Radio className="h-3.5 w-3.5" strokeWidth={1.75} />
                2027 Edition · Dates TBA
              </span>
              <span className="text-[#8B8B96]">
                COMSYS Educational Trust · Kolkata
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
              className="font-display text-5xl font-black leading-[0.94] tracking-[-0.04em] text-[#FAFAFA] sm:text-7xl lg:text-[5.8rem]"
            >
              <span className="block">COMSYS</span>
              <span className="block text-[#E0BE53]">HACKATHON</span>
              <span className="block text-[#FAFAFA]">
                2027<span className="text-[#2B8FD4]">.</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
              className="mt-7 max-w-2xl text-lg font-light leading-relaxed text-[#C4C4CC] sm:text-xl"
            >
              Research-grade machine learning, real benchmarks, and live jury
              defense — anchored by our confirmed{" "}
              <span className="font-semibold text-[#FAFAFA]">
                image dehazing to classification
              </span>{" "}
              track under the COMSYS Educational Trust banner.
            </motion.p>

            {/* Primary & Secondary CTAs */}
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
                  className="inline-flex h-13 items-center gap-2 rounded-md bg-[#E0BE53] px-7 text-sm font-bold text-[#09090B] transition-colors hover:bg-[#ECD073]"
                >
                  Register Your Team
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenNotify}
                  className="inline-flex h-13 cursor-pointer items-center gap-2 rounded-md bg-[#E0BE53] px-7 text-sm font-bold text-[#09090B] transition-colors hover:bg-[#ECD073] active:scale-[0.98]"
                >
                  Get Launch Alerts
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </button>
              )}

              <a
                href="#tracks"
                className="inline-flex h-13 items-center gap-2 rounded-md border border-white/25 bg-white/[0.04] px-7 text-sm font-semibold text-[#FAFAFA] transition-colors hover:border-[#E0BE53] hover:text-[#E0BE53]"
              >
                Try Track 01 Slider
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </motion.div>
          </div>

          {/* Right dramatic status / countdown dossier */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
            className="lg:col-span-4"
          >
            <div className="overflow-hidden rounded-xl border border-white/15 bg-[#111115]/95">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 font-mono text-xs">
                <span className="font-semibold text-[#E0BE53]">
                  Edition Dossier
                </span>
                <span className="tabular-nums text-[#8B8B96]">COMSYS-27</span>
              </div>

              <div className="p-5">
                {countdownEnabled && timeLeft ? (
                  <div>
                    <p className="font-mono text-xs text-[#8B8B96]">
                      {timeLeft.isLive ? "Live now" : "Launching in"}
                    </p>
                    <div className="mt-3 grid grid-cols-4 gap-2">
                      {[
                        { label: "D", value: timeLeft.days },
                        { label: "H", value: timeLeft.hours },
                        { label: "M", value: timeLeft.minutes },
                        { label: "S", value: timeLeft.seconds },
                      ].map((unit) => (
                        <div
                          key={unit.label}
                          className="rounded-lg border border-white/10 bg-[#09090B] py-3 text-center"
                        >
                          <div className="font-mono text-2xl font-bold tabular-nums text-[#FAFAFA]">
                            {String(unit.value).padStart(2, "0")}
                          </div>
                          <div className="mt-0.5 font-mono text-[10px] text-[#8B8B96]">
                            {unit.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="divide-y divide-white/10 text-sm">
                    <DossierRow
                      label="Track 01"
                      value="Dehaze → Classify"
                      highlight
                    />
                    <DossierRow label="Track 02" value="TBA" />
                    <DossierRow
                      label="Prize pool"
                      value={featureFlags.prizesRevealed ? "Announced" : "Pending"}
                    />
                    <DossierRow
                      label="Registration"
                      value={registrationUrl ? "Open" : "Soon"}
                      highlight={Boolean(registrationUrl)}
                    />
                  </div>
                )}

                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                  {metaItems.map((item) => (
                    <div key={item.label}>
                      <div className="font-mono text-[11px] text-[#8B8B96]">
                        {item.label}
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-[#FAFAFA]">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Architectural marquee ticker */}
      <div
        className="relative overflow-hidden border-t border-white/10 bg-[#E0BE53] py-3 text-[#09090B]"
        aria-hidden="true"
      >
        <div className="marquee-track">
          {[...tickerItems, ...tickerItems].map((text, idx) => (
            <span
              key={`${text}-${idx}`}
              className="mx-7 inline-flex items-center gap-7 font-display text-sm font-bold tracking-[0.04em] uppercase"
            >
              {text}
              <span className="h-1.5 w-1.5 rounded-full bg-[#09090B]" />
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
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <span className="font-mono text-xs text-[#8B8B96]">{label}</span>
      <span
        className={`font-mono text-xs font-semibold ${
          highlight ? "text-[#E0BE53]" : "text-[#FAFAFA]"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
