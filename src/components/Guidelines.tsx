"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { judgingCriteria, rulesAndEligibility } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Guidelines() {
  return (
    <section id="guidelines" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Rules & Evaluation"
          title="Strict standards. Zero guesswork."
          description="Guidelines for team eligibility, reproducible ML/DL codebases, and the tentative rubric used during evaluation."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {rulesAndEligibility.map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE }}
                className="liquid-card rounded-2xl p-6"
              >
                <h3 className="font-display text-lg font-bold text-[#F1F7FC]">
                  {category.title}
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#C3DAE8]">
                  {category.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E0BE53]"
                        strokeWidth={2.5}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
            className="liquid-glass-riso flex flex-col rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="flex items-baseline justify-between gap-2 border-b border-white/15 pb-4">
              <h3 className="font-display text-xl font-bold text-[#F1F7FC]">
                Evaluation Rubric
              </h3>
              <span className="font-mono text-xs font-bold text-[#E0BE53]">
                Tentative
              </span>
            </div>

            <div className="mt-6 flex-1 space-y-6">
              {judgingCriteria.map((criterion) => (
                <div key={criterion.label}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-semibold text-[#F1F7FC]">
                      {criterion.label}
                    </span>
                    <span className="font-mono text-xs font-bold tabular-nums text-[#38BDF8]">
                      {criterion.weight}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: criterion.weight }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: EASE }}
                      className="h-full rounded-full bg-gradient-to-r from-[#2A3FE5] via-[#38BDF8] to-[#FFCC00]"
                    />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#9EB8CC]">
                    {criterion.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 border-t border-white/15 pt-4 font-mono text-xs text-[#9EB8CC]">
              Final scoring formulas (e.g., restoration quality &amp; F1 on Track
              01) release with the official rulebook.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
