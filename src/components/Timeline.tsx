"use client";

import React from "react";
import { motion } from "framer-motion";
import { timeline } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Timeline() {
  return (
    <section
      id="timeline"
      className="scroll-mt-20 border-b border-white/10 bg-[#0C0C10] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader
              index="04"
              eyebrow="Schedule"
              title="Five stages to finale."
              description="From team registration and dataset release to reproducible submission and live jury Q&A."
            />
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-white/10 rounded-2xl border border-white/12 bg-[#111115]">
              {timeline.map((item, idx) => (
                <motion.li
                  key={item.phase}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE }}
                  className="grid gap-4 p-6 transition-colors hover:bg-white/[0.02] sm:grid-cols-12 sm:items-start sm:gap-6 sm:p-7"
                >
                  <div className="sm:col-span-3">
                    <div className="font-display text-2xl font-black tabular-nums text-[#E0BE53]">
                      0{idx + 1}
                    </div>
                    <div className="mt-1 font-mono text-xs text-[#8B8B96]">
                      {item.dateLabel}
                    </div>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-display text-xl font-bold text-[#FAFAFA]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {item.description}
                    </p>
                    <p className="mt-3 font-mono text-xs text-[#2B8FD4]">
                      Deliverable → {item.deliverable}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
