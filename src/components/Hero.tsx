"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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
      className="relative mx-auto max-w-6xl px-4 pt-20 pb-20 sm:px-6 sm:pt-28 sm:pb-24"
    >
      <div className="mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="text-[13px] font-medium text-[#E0BE53]"
        >
          {eventMeta.organizer} · {eventMeta.motto}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
          className="mt-4 text-4xl font-semibold leading-[1.04] tracking-[-0.035em] text-[#F5F7FA] sm:text-6xl lg:text-[4.6rem]"
        >
          COMSYS Hackathon 2027
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
          className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-[#A7B8C9] sm:text-xl"
        >
          Research-grade machine learning under the COMSYS banner — featuring an
          image dehazing to classification track alongside a second track under
          finalization.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: EASE }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          {registrationUrl ? (
            <a
              href={registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-riso-gold inline-flex h-11 items-center gap-1.5 rounded-full px-6 text-sm"
            >
              Register Now
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenNotify}
              className="btn-riso-gold inline-flex h-11 cursor-pointer items-center rounded-full px-6 text-sm"
            >
              Get Launch Alerts
            </button>
          )}

          <a
            href="#tracks"
            className="btn-liquid-glass inline-flex h-11 items-center gap-1.5 rounded-full px-6 text-sm font-medium"
          >
            Explore Tracks
            <ArrowRight className="h-4 w-4 text-[#A7B8C9]" strokeWidth={1.75} />
          </a>
        </motion.div>
      </div>

      {/* Sleek horizontal frosted glass edition bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.24, ease: EASE }}
        className="liquid-glass mx-auto mt-14 max-w-4xl rounded-2xl p-2 sm:mt-16"
      >
        {countdownEnabled && timeLeft && !timeLeft.isLive ? (
          <div className="grid grid-cols-4 divide-x divide-white/[0.08] py-3 text-center">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Minutes", value: timeLeft.minutes },
              { label: "Seconds", value: timeLeft.seconds },
            ].map((u) => (
              <div key={u.label} className="px-2">
                <div className="text-2xl font-semibold tabular-nums text-[#F5F7FA] sm:text-3xl">
                  {String(u.value).padStart(2, "0")}
                </div>
                <div className="mt-0.5 text-[11px] text-[#8DA2B5]">
                  {u.label}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 divide-white/[0.08] sm:grid-cols-4 sm:divide-x">
            {metaItems.map((item) => (
              <div key={item.label} className="px-5 py-3.5 text-center sm:text-left">
                <div className="text-[11px] font-medium text-[#8DA2B5]">
                  {item.label}
                </div>
                <div className="mt-1 text-sm font-semibold tabular-nums text-[#F5F7FA]">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] text-[#8DA2B5]">
        <span>Track 01: ML/DL Dehaze → Classify</span>
        <span className="text-white/20">·</span>
        <span>Track 02: To be announced</span>
        <span className="text-white/20">·</span>
        <span>
          Prize pool: {featureFlags.prizesRevealed ? "Announced" : "Pending"}
        </span>
      </div>
    </section>
  );
}
