"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { pastEditions } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Legacy() {
  return (
    <section id="legacy" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Past Editions"
          title="Three editions built before 2027."
          description="Official COMSYS Hackathon archives from comsystrust.org — organized with CodeClub Jadavpur University and host institutions."
        />

        <div className="mt-12 space-y-5">
          {pastEditions.map((item, idx) => (
            <motion.article
              key={item.edition}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.06, ease: EASE }}
              className="liquid-card grid gap-5 rounded-3xl p-6 sm:p-8 md:grid-cols-12 md:items-center md:gap-8"
            >
              <div className="md:col-span-2">
                <div className="riso-offset-title font-display text-4xl font-bold tabular-nums text-[#E0BE53]">
                  {item.year}
                </div>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-display text-2xl font-bold text-[#F1F7FC]">
                  {item.edition}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#38BDF8]">
                  {item.association} · {item.venue}
                </p>
                <p className="mt-2.5 inline-block rounded-lg border border-[#E0BE53]/35 bg-[#E0BE53]/15 px-2.5 py-1 font-mono text-xs font-bold text-[#E0BE53]">
                  {item.stats}
                </p>
              </div>

              <div className="md:col-span-4">
                <p className="text-sm leading-relaxed text-[#C3DAE8]">
                  {item.summary}
                </p>
              </div>

              <div className="md:col-span-2 md:text-right">
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-liquid-glass inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 font-mono text-xs font-bold"
                >
                  Archive
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E0BE53]" strokeWidth={2} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
