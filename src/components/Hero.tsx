"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Calendar,
  Globe2,
  MapPin,
  Megaphone,
  Users,
} from "lucide-react";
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
    { icon: Calendar, label: "Dates", value: eventMeta.dateDisplay },
    { icon: MapPin, label: "Venue", value: eventMeta.venueShort },
    { icon: Users, label: "Team Size", value: eventMeta.teamSizeShort },
    { icon: Globe2, label: "Mode", value: eventMeta.modeShort },
  ];

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-[#011523] text-white"
    >
      {/* Classic academic blue-to-navy gradient overlay matching comsystrust.org */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,#011523_0%,#022a47_55%,#026191_100%)] opacity-95"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-navy-grid" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#e0be53] via-[#0088cc] to-[#e0be53]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e0be53]/50 bg-[#e0be53]/10 px-3.5 py-1 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#e0be53]"
            >
              {eventMeta.eyebrowText}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-display text-3xl font-black leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
            >
              COMSYS Hackathon{" "}
              <span className="text-[#e0be53]">2027</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mt-3 font-serif text-lg italic text-sky-200 sm:text-xl"
            >
              &ldquo;{eventMeta.motto}&rdquo; — {eventMeta.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-200 sm:text-base"
            >
              {eventMeta.subheadline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              {registrationUrl ? (
                <a
                  href={registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#e0be53] px-6 py-3 text-sm font-bold text-[#011523] shadow-sm transition-colors hover:bg-[#ecd073]"
                >
                  Register Now
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenNotify}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#e0be53] px-6 py-3 text-sm font-bold text-[#011523] shadow-sm transition-colors hover:bg-[#ecd073]"
                >
                  <Bell className="h-4 w-4" />
                  Pre-Register / Get Notified
                </button>
              )}

              <a
                href="#tracks"
                className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                Explore Tracks
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>

            {/* Compact metadata bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {metaItems.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-lg border border-white/15 bg-[#011523]/60 px-3.5 py-2.5 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-sky-200">
                    <Icon className="h-3.5 w-3.5 text-[#e0be53]" />
                    {label}
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">{value}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Official Notice / Countdown Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-xl border border-white/20 bg-white text-[#1f2937] shadow-2xl">
              <div className="flex items-center justify-between border-b-2 border-[#e0be53] bg-[#011523] px-5 py-3.5 text-white">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em]">
                  <Megaphone className="h-4 w-4 text-[#e0be53]" />
                  Official Bulletin • 2027
                </div>
                <span className="rounded bg-[#e0be53] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#011523]">
                  {countdownEnabled ? "Scheduled" : "Upcoming"}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                {countdownEnabled && timeLeft ? (
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#026191]">
                      {timeLeft.isLive ? "Competition Live" : "Countdown to Opening"}
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold text-[#011523]">
                      {eventMeta.dateDisplay}
                    </h2>
                    {!timeLeft.isLive && (
                      <div className="mt-4 grid grid-cols-4 gap-2">
                        {[
                          { label: "Days", value: timeLeft.days },
                          { label: "Hrs", value: timeLeft.hours },
                          { label: "Min", value: timeLeft.minutes },
                          { label: "Sec", value: timeLeft.seconds },
                        ].map((u) => (
                          <div
                            key={u.label}
                            className="rounded-lg border border-slate-200 bg-[#f2f8f9] py-2.5 text-center"
                          >
                            <div className="font-mono text-2xl font-bold tabular-nums text-[#011523]">
                              {String(u.value).padStart(2, "0")}
                            </div>
                            <div className="font-mono text-[10px] uppercase text-slate-500">
                              {u.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#011523]">
                      COMSYS Hackathon 2027 — Dates TBA
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      Official schedule, dataset release, and registration details are
                      under preparation by the COMSYS Educational Trust organizing committee.
                    </p>

                    <div className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-[#f8fafc] text-xs">
                      <NoticeRow
                        label="Track 01 (ML / DL)"
                        value="Dehaze → Classify"
                        tone="confirmed"
                      />
                      <NoticeRow
                        label="Track 02"
                        value="To Be Announced"
                        tone="tba"
                      />
                      <NoticeRow
                        label="Registration"
                        value={registrationUrl ? "Open" : "Opening Soon"}
                        tone={registrationUrl ? "confirmed" : "tba"}
                      />
                      <NoticeRow
                        label="Prize Pool"
                        value={featureFlags.prizesRevealed ? "Announced" : "Revealing Soon"}
                        tone={featureFlags.prizesRevealed ? "confirmed" : "tba"}
                      />
                    </div>
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <span className="text-slate-500">{eventMeta.trustRegn.split("•")[0].trim()}</span>
                  <button
                    type="button"
                    onClick={onOpenNotify}
                    className="cursor-pointer font-semibold text-[#026191] hover:underline"
                  >
                    Receive alerts →
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function NoticeRow({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "confirmed" | "tba";
}) {
  return (
    <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
      <span className="font-medium text-slate-600">{label}</span>
      <span
        className={`rounded px-2 py-0.5 font-mono text-[10.5px] font-semibold ${
          tone === "confirmed"
            ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
            : "bg-sky-50 text-[#026191] ring-1 ring-sky-200"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
