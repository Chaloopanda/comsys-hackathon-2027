"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  HelpCircle,
  Lock,
  Unlock,
} from "lucide-react";
import { featureFlags, tracks, type TrackIconName } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const iconMap: Record<TrackIconName, React.ComponentType<{ className?: string }>> = {
  Eye,
  HelpCircle,
};

export function Tracks() {
  const revealed = featureFlags.tracksRevealed;

  return (
    <section
      id="tracks"
      className="scroll-mt-28 border-y border-slate-200 bg-[#f2f8f9] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Competition Tracks"
          title="Two tracks — ML/DL Dehaze-to-Classify & Track II (TBA)."
          description="COMSYS Hackathon 2027 follows a focused two-track structure. Track 01 focuses on an end-to-end machine learning / deep learning image dehazing and classification pipeline; Track 02 will be announced once finalized by the committee."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {tracks.map((track, idx) => {
            const Icon = iconMap[track.icon];
            const isPrimary = track.isConfirmedFocus;
            const isLocked = !revealed && track.isLocked;

            return (
              <motion.article
                key={track.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`academic-card academic-card-hover flex h-full flex-col rounded-xl p-6 sm:p-8 ${
                  isPrimary
                    ? "border-t-4 border-t-[#026191] lg:col-span-7"
                    : "border-t-4 border-t-[#e0be53] border-dashed bg-white/90 lg:col-span-5"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                        isPrimary
                          ? "bg-[#011523] text-[#e0be53]"
                          : "bg-amber-50 text-[#9c7f28] ring-1 ring-amber-200"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#026191]">
                        {track.code}
                      </span>
                      <h3 className="font-display text-xl font-bold text-[#011523] sm:text-2xl">
                        {track.title}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wide ${
                      isPrimary
                        ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                        : "bg-amber-50 text-amber-800 ring-1 ring-amber-200"
                    }`}
                  >
                    {isPrimary ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <Lock className="h-3.5 w-3.5" />
                    )}
                    {track.statusBadge}
                  </span>
                </div>

                <p className="mt-3 text-sm font-semibold text-[#026191]">
                  {track.subtitle}
                </p>

                <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569]">
                  {track.shortDescription}
                </p>

                {/* Visual Two-Stage Pipeline for Track 01 */}
                {track.pipeline && (
                  <div className="mt-6 rounded-lg border border-slate-200 bg-[#f8fafc] p-4">
                    <div className="mb-3 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-500">
                      Expected Pipeline Overview
                    </div>
                    <div className="grid gap-2.5 sm:grid-cols-4">
                      {track.pipeline.map((node, pIdx) => (
                        <div key={node.step} className="relative flex items-center gap-2">
                          <div className="w-full rounded-md border border-slate-200 bg-white px-3 py-2.5">
                            <div className="font-mono text-[10px] font-bold text-[#026191]">
                              STAGE {node.step}
                            </div>
                            <div className="mt-0.5 text-xs font-semibold text-[#011523]">
                              {node.label}
                            </div>
                          </div>
                          {pIdx < track.pipeline!.length - 1 && (
                            <ArrowRight
                              className="hidden h-4 w-4 shrink-0 text-[#026191] sm:block"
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
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
                    >
                      {kw}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-1 items-end border-t border-slate-200 pt-4">
                  <div className="flex items-start gap-2 text-xs leading-relaxed text-slate-600">
                    {isLocked ? (
                      <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#026191]" />
                    ) : (
                      <Unlock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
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
