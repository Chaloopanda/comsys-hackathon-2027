"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, History, MapPin } from "lucide-react";
import { pastEditions } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

export function Legacy() {
  return (
    <section id="legacy" className="scroll-mt-28 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Past Editions"
          title="Continuing the COMSYS Hackathon legacy."
          description="Previous editions organized by COMSYS Educational Trust (in collaboration with CodeClub Jadavpur University and host institutions) attracted hundreds of student teams across India."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pastEditions.map((item, idx) => (
            <motion.article
              key={item.edition}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="academic-card academic-card-hover flex h-full flex-col rounded-xl p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded bg-[#011523] px-2.5 py-1 font-mono text-[11px] font-bold text-[#e0be53]">
                  <History className="h-3.5 w-3.5" />
                  {item.year}
                </span>
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#026191]">
                  {item.association}
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-bold text-[#011523]">
                {item.edition}
              </h3>

              <div className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <MapPin className="h-3.5 w-3.5 text-[#026191]" />
                {item.venue}
              </div>

              <div className="mt-3 rounded-md bg-[#f2f8f9] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#011523]">
                {item.stats}
              </div>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#475569]">
                {item.summary}
              </p>

              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#026191] hover:underline"
              >
                Read official archive on comsystrust.org
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
