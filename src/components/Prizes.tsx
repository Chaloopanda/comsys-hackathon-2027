"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Lock, Medal, Sparkles, Trophy } from "lucide-react";
import { featureFlags, prizes, specialAwards } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

export function Prizes() {
  const revealed = featureFlags.prizesRevealed;

  const first = prizes.find((p) => p.rank === 1);
  const second = prizes.find((p) => p.rank === 2);
  const third = prizes.find((p) => p.rank === 3);
  const podiumOrder = [second, first, third].filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  const getIcon = (rank: number) => {
    if (rank === 1) return Trophy;
    if (rank === 2) return Medal;
    return Award;
  };

  return (
    <section id="prizes" className="scroll-mt-28 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Awards & Certificates"
          title="Recognition under the COMSYS Educational Trust banner."
          description="Winners and top finalists receive awards, citations, and verified certificates. Final prize pool amounts will be announced prior to registration."
          align="center"
        />

        {!revealed && (
          <div className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full bg-amber-50 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-800 ring-1 ring-amber-200">
            <Lock className="h-3.5 w-3.5" />
            Prize Pool Details — Announcing Soon
          </div>
        )}

        <div className="mt-10 grid items-end gap-5 lg:grid-cols-3">
          {podiumOrder.map((tier, idx) => {
            const Icon = getIcon(tier.rank);
            const isChampion = tier.rank === 1;

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`rounded-xl border p-6 sm:p-7 ${
                  isChampion
                    ? "order-first border-[#e0be53] bg-[#011523] text-white shadow-xl lg:order-none lg:-translate-y-3 lg:py-8"
                    : "academic-card"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-lg ${
                      isChampion
                        ? "bg-[#e0be53] text-[#011523]"
                        : "bg-[#f2f8f9] text-[#026191] ring-1 ring-sky-200"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span
                    className={`font-mono text-xs font-bold uppercase tracking-[0.14em] ${
                      isChampion ? "text-[#e0be53]" : "text-slate-400"
                    }`}
                  >
                    0{tier.rank}
                  </span>
                </div>

                <div
                  className={`mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] ${
                    isChampion ? "text-sky-200" : "text-[#026191]"
                  }`}
                >
                  {tier.label}
                </div>
                <h3
                  className={`mt-1 font-display text-2xl font-bold ${
                    isChampion ? "text-white" : "text-[#011523]"
                  }`}
                >
                  {tier.title}
                </h3>

                <div
                  className={`mt-4 rounded-lg border px-4 py-3 ${
                    isChampion
                      ? "border-white/15 bg-white/10"
                      : "border-slate-200 bg-[#f8fafc]"
                  }`}
                >
                  {revealed ? (
                    <div
                      className={`font-display text-2xl font-bold ${
                        isChampion ? "text-[#e0be53]" : "text-[#011523]"
                      }`}
                    >
                      {tier.amount}
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <span
                        className={`select-none font-display text-xl font-bold blur-[4px] ${
                          isChampion ? "text-white/50" : "text-[#011523]/40"
                        }`}
                        aria-hidden="true"
                      >
                        ₹XX,XXX
                      </span>
                      <span
                        className={`font-mono text-[11px] font-semibold uppercase ${
                          isChampion ? "text-[#e0be53]" : "text-[#026191]"
                        }`}
                      >
                        Revealing Soon
                      </span>
                    </div>
                  )}
                </div>

                <ul
                  className={`mt-5 space-y-2.5 text-sm ${
                    isChampion ? "text-slate-200" : "text-[#475569]"
                  }`}
                >
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5">
                      <Sparkles
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isChampion ? "text-[#e0be53]" : "text-[#026191]"
                        }`}
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {specialAwards.map((award, idx) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="rounded-xl border border-slate-200 bg-[#f2f8f9] p-5"
            >
              <h4 className="font-display text-sm font-bold text-[#011523]">
                {award.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                {award.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
