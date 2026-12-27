"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { judgingCriteria, rulesAndEligibility } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Guidelines() {
  return (
    <section
      id="guidelines"
      className="scroll-mt-20 border-b border-white/10 bg-[#0C0C10] py-20 sm:py-28"
    >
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
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE }}
                className="stage-panel rounded-2xl p-6"
              >
                <h3 className="font-display text-lg font-bold text-[#FAFAFA]">
                  {category.title}
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {category.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E0BE53]"
                        strokeWidth={2}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE }}
            className="stage-panel flex flex-col rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="flex items-baseline justify-between gap-2 border-b border-white/10 pb-4">
              <h3 className="font-display text-xl font-bold text-[#FAFAFA]">
                Evaluation Rubric
              </h3>
              <span className="font-mono text-xs text-[#E0BE53]">Tentative</span>
            </div>

            <div className="mt-6 flex-1 space-y-6">
              {judgingCriteria.map((criterion) => (
                <div key={criterion.label}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-semibold text-[#FAFAFA]">
                      {criterion.label}
                    </span>
                    <span className="font-mono text-xs font-bold tabular-nums text-[#E0BE53]">
                      {criterion.weight}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
                    <div
                      className="h-full rounded-full bg-[#E0BE53]"
                      style={{ width: criterion.weight }}
                    />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#8B8B96]">
                    {criterion.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-[#8B8B96]">
              Final scoring formulas (e.g., restoration quality &amp; F1 on Track 01)
              release with the official rulebook.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
