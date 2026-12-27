"use client";

import React from "react";
import { motion } from "framer-motion";
import { timeline } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Timeline() {
  return (
    <section id="timeline" className="relative scroll-mt-24 py-20 sm:py-28">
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

          <div className="space-y-4 lg:col-span-8">
            {timeline.map((item, idx) => (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE }}
                className="liquid-card grid gap-4 rounded-2xl p-6 sm:grid-cols-12 sm:items-start sm:gap-6"
              >
                <div className="sm:col-span-3">
                  <div className="font-display text-3xl font-bold tabular-nums text-[#E0BE53]">
                    0{idx + 1}
                  </div>
                  <div className="mt-1 font-mono text-xs text-[#38BDF8]">
                    {item.dateLabel}
                  </div>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-display text-xl font-bold text-[#F1F7FC]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C3DAE8]">
                    {item.description}
                  </p>
                  <p className="mt-3 font-mono text-xs text-[#E0BE53]">
                    Deliverable → {item.deliverable}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
