"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CalendarClock, CheckCircle2 } from "lucide-react";
import { timeline } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

export function Timeline() {
  return (
    <section
      id="timeline"
      className="scroll-mt-28 border-y border-slate-200 bg-[#f2f8f9] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Schedule & Stages"
          title="Five-phase competition workflow."
          description="From registration and dataset release to reproducible submission and live jury defense. Exact dates will be published once finalized."
          align="center"
        />

        <div className="relative mx-auto mt-12 max-w-4xl">
          <div
            className="absolute top-2 bottom-2 left-5 w-[2px] bg-[#cbd5e1] md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-6 md:space-y-8">
            {timeline.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.phase}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="relative grid md:grid-cols-2 md:gap-10"
                >
                  <div
                    className="absolute top-5 left-5 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#011523] bg-[#e0be53] md:left-1/2"
                    aria-hidden="true"
                  />

                  <div
                    className={`pl-12 md:pl-0 ${
                      isLeft
                        ? "md:col-start-1 md:pr-4 md:text-right"
                        : "md:col-start-2 md:pl-4"
                    }`}
                  >
                    <div className="academic-card academic-card-hover rounded-xl p-5 sm:p-6">
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          isLeft ? "md:justify-end" : ""
                        }`}
                      >
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#026191]">
                          {item.phase}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#011523] ring-1 ring-slate-200">
                          <CalendarClock className="h-3 w-3 text-[#026191]" />
                          {item.dateLabel}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-lg font-bold text-[#011523]">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                        {item.description}
                      </p>

                      <div
                        className={`mt-3.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-emerald-700 ${
                          isLeft ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        {item.status === "completed" ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                        )}
                        <span>Deliverable: {item.deliverable}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
