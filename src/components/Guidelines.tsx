"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Scale, ShieldAlert } from "lucide-react";
import { judgingCriteria, rulesAndEligibility } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

export function Guidelines() {
  return (
    <section
      id="guidelines"
      className="scroll-mt-28 border-y border-slate-200 bg-[#f2f8f9] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Rules & Evaluation"
          title="Academic rigor, reproducibility, and fair evaluation."
          description="Guidelines for team eligibility, reproducible ML/DL submissions, and the tentative judging rubric for COMSYS Hackathon 2027."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {rulesAndEligibility.map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="academic-card rounded-xl p-5 sm:p-6"
              >
                <div className="flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-[#026191]" />
                  <h3 className="font-display text-base font-bold text-[#011523]">
                    {category.title}
                  </h3>
                </div>
                <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[#475569]">
                  {category.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-600" />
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
            transition={{ duration: 0.45, delay: 0.08 }}
            className="academic-card flex flex-col rounded-xl border-t-4 border-t-[#011523] p-6 sm:p-7 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#011523] text-[#e0be53]">
                  <Scale className="h-4 w-4" />
                </span>
                <h3 className="font-display text-lg font-bold text-[#011523]">
                  Evaluation Criteria
                </h3>
              </div>
              <span className="font-mono text-[10.5px] font-semibold uppercase text-slate-500">
                Tentative Rubric
              </span>
            </div>

            <div className="mt-6 flex-1 space-y-5">
              {judgingCriteria.map((criterion) => (
                <div key={criterion.label}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-bold text-[#011523]">
                      {criterion.label}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#026191]">
                      {criterion.weight}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#011523] to-[#0088cc]"
                      style={{ width: criterion.weight }}
                    />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                    {criterion.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-lg border border-slate-200 bg-[#f8fafc] px-4 py-2.5 font-mono text-[11px] text-slate-600">
              Final scoring formulas (e.g., PSNR/SSIM &amp; F1 for Track 01) will be
              published with the official rulebook.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
