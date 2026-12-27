"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { pastEditions } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Legacy() {
  return (
    <section
      id="legacy"
      className="scroll-mt-20 border-b border-white/10 bg-[#09090B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Past Editions"
          title="Six editions built before 2027."
          description="Official COMSYS Hackathon archives (2023–2025) alongside the COMSYS and ICDEC conference series (including COMSYS 2026 in Prague and ICDEC 2026 at SVNIT Surat)."
        />

        <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {pastEditions.map((item, idx) => (
            <motion.article
              key={item.edition}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE }}
              className="group grid gap-5 py-9 transition-colors hover:bg-white/[0.02] md:grid-cols-12 md:items-center md:gap-8 md:px-4"
            >
              <div className="md:col-span-2">
                <div className="font-display text-4xl font-black tabular-nums tracking-[-0.04em] text-white/25 transition-colors group-hover:text-[#E0BE53]">
                  {item.year}
                </div>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-display text-2xl font-bold text-[#FAFAFA]">
                  {item.edition}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#2B8FD4]">
                  {item.association} · {item.venue}
                </p>
                <p className="mt-2 inline-block rounded bg-white/[0.06] px-2.5 py-1 font-mono text-xs font-medium text-[#E0BE53]">
                  {item.stats}
                </p>
              </div>

              <div className="md:col-span-4">
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  {item.summary}
                </p>
              </div>

              <div className="md:col-span-2 md:text-right">
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3.5 py-2 font-mono text-xs font-semibold text-[#FAFAFA] transition-colors hover:border-[#E0BE53] hover:bg-[#E0BE53] hover:text-[#09090B]"
                >
                  Archive
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
