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
      className="scroll-mt-24 border-y border-[#0c1f30]/8 bg-[#f6f8fa] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Rules and evaluation"
          title="Standards for eligibility and reproducible work"
          description="Guidelines for team structure, open-source disclosure, and the tentative rubric used during evaluation."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {rulesAndEligibility.map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE }}
                className="editorial-card rounded-2xl p-6"
              >
                <h3 className="font-display text-lg font-medium text-[#0c1f30]">
                  {category.title}
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#415262]">
                  {category.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0b5b8a]"
                        strokeWidth={1.5}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE }}
            className="editorial-card flex flex-col rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="flex items-baseline justify-between gap-2 border-b border-[#0c1f30]/10 pb-4">
              <h3 className="font-display text-xl font-medium text-[#0c1f30]">
                Evaluation rubric
              </h3>
              <span className="font-mono text-xs tabular-nums text-[#5d6e7e]">
                Tentative
              </span>
            </div>

            <div className="mt-6 flex-1 space-y-6">
              {judgingCriteria.map((criterion) => (
                <div key={criterion.label}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-medium text-[#0c1f30]">
                      {criterion.label}
                    </span>
                    <span className="font-mono text-xs font-medium tabular-nums text-[#0b5b8a]">
                      {criterion.weight}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#eef2f6]">
                    <div
                      className="h-full rounded-full bg-[#0c1f30]"
                      style={{ width: criterion.weight }}
                    />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#5d6e7e]">
                    {criterion.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 border-t border-[#0c1f30]/8 pt-4 text-xs leading-relaxed text-[#5d6e7e]">
              Exact scoring formulas (for example restoration fidelity and F1 on Track
              01) will be released in the official rulebook.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
