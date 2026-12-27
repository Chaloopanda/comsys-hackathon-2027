"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { pastEditions } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Legacy() {
  return (
    <section id="legacy" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Past editions"
          title="Previous COMSYS hackathons"
          description="Earlier editions organized by COMSYS Educational Trust in cooperation with CodeClub Jadavpur University and host institutions."
        />

        <div className="mt-12 divide-y divide-[#0c1f30]/10 border-y border-[#0c1f30]/10">
          {pastEditions.map((item, idx) => (
            <motion.article
              key={item.edition}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE }}
              className="grid gap-4 py-8 md:grid-cols-12 md:items-start md:gap-8"
            >
              <div className="md:col-span-2">
                <div className="font-mono text-sm font-medium tabular-nums text-[#0c1f30]">
                  {item.year}
                </div>
                <div className="mt-1 text-xs text-[#5d6e7e]">
                  {item.association}
                </div>
              </div>

              <div className="md:col-span-3">
                <h3 className="font-display text-xl font-medium text-[#0c1f30]">
                  {item.edition}
                </h3>
                <p className="mt-1 text-sm text-[#415262]">{item.venue}</p>
                <p className="mt-2 font-mono text-xs tabular-nums text-[#0b5b8a]">
                  {item.stats}
                </p>
              </div>

              <div className="md:col-span-5">
                <p className="text-sm leading-relaxed text-[#415262]">
                  {item.summary}
                </p>
              </div>

              <div className="md:col-span-2 md:text-right">
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#0b5b8a] transition-colors duration-150 hover:text-[#0c1f30]"
                >
                  Archive
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
