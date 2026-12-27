"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Check, Medal, Trophy } from "lucide-react";
import { featureFlags, prizes, specialAwards } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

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
    <section id="prizes" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Awards & Recognition"
          title="Built for standout engineering."
          description={
            revealed
              ? "Awards, citations, and official certificates under the COMSYS Educational Trust banner."
              : "Exact prize pool figures are pending approval and will be published before registration opens."
          }
          align="center"
        />

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {podiumOrder.map((tier, idx) => {
            const Icon = getIcon(tier.rank);
            const isChampion = tier.rank === 1;

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                className={`flex flex-col rounded-3xl p-7 sm:p-8 ${
                  isChampion
                    ? "order-first border border-white/40 bg-[#E0BE53] text-[#011523] lg:order-none lg:-my-3"
                    : "liquid-card text-[#F1F7FC]"
                }`}
                style={
                  isChampion
                    ? {
                        boxShadow:
                          "inset 0 1px 0 rgba(255,255,255,0.55), 8px 8px 0 rgba(0, 136, 204, 0.85)",
                      }
                    : undefined
                }
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className={`h-6 w-6 ${
                      isChampion ? "text-[#011523]" : "text-[#E0BE53]"
                    }`}
                    strokeWidth={2}
                  />
                  <span
                    className={`font-display text-3xl font-bold tabular-nums ${
                      isChampion ? "text-[#011523]/30" : "text-[#38BDF8]/40"
                    }`}
                  >
                    0{tier.rank}
                  </span>
                </div>

                <p
                  className={`mt-5 font-mono text-xs font-bold ${
                    isChampion ? "text-[#011523]/75" : "text-[#38BDF8]"
                  }`}
                >
                  {tier.label}
                </p>
                <h3 className="mt-1 font-display text-3xl font-bold tracking-[-0.02em]">
                  {tier.title}
                </h3>

                <div
                  className={`mt-6 border-y py-4 ${
                    isChampion ? "border-[#011523]/20" : "border-white/15"
                  }`}
                >
                  <div className="font-mono text-xl font-bold tabular-nums">
                    {revealed ? tier.amount : "Prize Pool Pending"}
                  </div>
                </div>

                <ul
                  className={`mt-6 space-y-3 text-sm font-medium ${
                    isChampion ? "text-[#011523]/90" : "text-[#C3DAE8]"
                  }`}
                >
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isChampion ? "text-[#011523]" : "text-[#E0BE53]"
                        }`}
                        strokeWidth={2.5}
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {specialAwards.map((award) => (
            <div key={award.title} className="liquid-card rounded-2xl p-5">
              <h4 className="font-display text-base font-bold text-[#F1F7FC]">
                {award.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#B6CADB]">
                {award.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
