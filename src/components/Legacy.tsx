"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { pastEditions } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Legacy() {
  return (
    <section id="legacy" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Past editions"
          title="Six editions from 2023 to 2025."
          description="Previous hackathons organized under the COMSYS Educational Trust banner alongside COMSYS and ICDEC conferences. COMSYS 2026 (Prague) and ICDEC 2026 (SVNIT Surat) continued the conference series into 2026."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {pastEditions.map((item, idx) => (
            <motion.article
              key={item.edition}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE }}
              className="liquid-card flex h-full flex-col rounded-2xl p-6"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold tabular-nums text-[#E0BE53]">
                  {item.year}
                </span>
                <span className="text-[#8DA2B5]">{item.association}</span>
              </div>

              <h3 className="mt-3 text-lg font-semibold text-[#F5F7FA]">
                {item.edition}
              </h3>
              <p className="mt-1 text-xs text-[#38BDF8]">{item.stats}</p>
              <p className="mt-1 text-xs text-[#8DA2B5]">{item.venue}</p>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A7B8C9]">
                {item.summary}
              </p>

              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-[#E5ECF2] transition-colors hover:text-[#E0BE53]"
              >
                Official reference
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
