"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Eye, HelpCircle, Lock, Unlock } from "lucide-react";
import { featureFlags, tracks, type TrackIconName } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

const iconMap: Record<TrackIconName, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Eye,
  HelpCircle,
};

export function Tracks() {
  const revealed = featureFlags.tracksRevealed;

  return (
    <section
      id="tracks"
      className="scroll-mt-24 border-y border-[#0c1f30]/8 bg-[#f6f8fa] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Competition tracks"
          title="Two tracks for the 2027 edition"
          description="Track 01 is confirmed around a two-stage ML and deep learning image dehazing and classification pipeline. Track 02 remains under review until the committee publishes its final brief."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {tracks.map((track, idx) => {
            const Icon = iconMap[track.icon];
            const isPrimary = track.isConfirmedFocus;
            const isLocked = !revealed && track.isLocked;

            return (
              <motion.article
                key={track.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE }}
                className={`editorial-card-interactive flex h-full flex-col rounded-2xl p-6 sm:p-8 ${
                  isPrimary ? "lg:col-span-7" : "bg-[#fafbfc] lg:col-span-5"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#0c1f30]/10 bg-[#f6f8fa] text-[#0c1f30]">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <span className="font-mono text-xs text-[#5d6e7e]">
                      {track.code}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-2 text-xs font-medium text-[#415262]">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isPrimary ? "bg-[#15803d]" : "bg-[#9a7a22]"
                      }`}
                      aria-hidden="true"
                    />
                    {isPrimary ? "Confirmed domain" : "To be announced"}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.015em] text-[#0c1f30]">
                  {track.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#0b5b8a]">
                  {track.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#415262]">
                  {track.shortDescription}
                </p>

                {track.pipeline && (
                  <div className="mt-6 rounded-xl border border-[#0c1f30]/8 bg-[#f6f8fa] p-4">
                    <p className="mb-3 text-xs font-medium text-[#5d6e7e]">
                      Pipeline stages
                    </p>
                    <div className="grid gap-2 sm:grid-cols-4">
                      {track.pipeline.map((node, pIdx) => (
                        <div key={node.step} className="flex items-center gap-2">
                          <div className="w-full rounded-lg border border-[#0c1f30]/8 bg-white px-3 py-2.5">
                            <div className="font-mono text-xs tabular-nums text-[#5d6e7e]">
                              {node.step}
                            </div>
                            <div className="mt-0.5 text-xs font-medium text-[#0c1f30]">
                              {node.label}
                            </div>
                          </div>
                          {pIdx < track.pipeline!.length - 1 && (
                            <ArrowRight
                              className="hidden h-4 w-4 shrink-0 text-[#5d6e7e] sm:block"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap gap-2">
                  {track.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-md bg-[#eef2f6] px-2.5 py-1 text-xs text-[#415262]"
                    >
                      {kw}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-1 items-end border-t border-[#0c1f30]/8 pt-4">
                  <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#5d6e7e]">
                    {isLocked ? (
                      <Lock
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5d6e7e]"
                        strokeWidth={1.5}
                      />
                    ) : (
                      <Unlock
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803d]"
                        strokeWidth={1.5}
                      />
                    )}
                    <span>{track.problemStatementNote}</span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
