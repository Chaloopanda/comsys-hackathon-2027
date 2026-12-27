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
      className="scroll-mt-24 border-y border-[#0c1f30]/8 bg-[#f6f8fa] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader
              eyebrow="Schedule"
              title="Competition stages"
              description="Five structured milestones from registration through final evaluation. Exact dates will be published alongside the official launch notice."
            />
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-[#0c1f30]/10 rounded-2xl border border-[#0c1f30]/10 bg-white">
              {timeline.map((item, idx) => (
                <motion.li
                  key={item.phase}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE }}
                  className="grid gap-3 p-6 sm:grid-cols-12 sm:gap-6 sm:p-7"
                >
                  <div className="sm:col-span-3">
                    <div className="font-mono text-xs tabular-nums text-[#5d6e7e]">
                      {item.phase}
                    </div>
                    <div className="mt-1 font-mono text-xs font-medium tabular-nums text-[#0b5b8a]">
                      {item.dateLabel}
                    </div>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-display text-xl font-medium text-[#0c1f30]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#415262]">
                      {item.description}
                    </p>
                    <p className="mt-3 text-xs text-[#5d6e7e]">
                      Deliverable:{" "}
                      <span className="font-medium text-[#0f1d2a]">
                        {item.deliverable}
                      </span>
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
