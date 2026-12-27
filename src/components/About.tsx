"use client";

import React from "react";
import { motion } from "framer-motion";
import { eventMeta, stats } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

const pillars = [
  {
    title: "Continual Innovation",
    description:
      "Supporting research, creativity, and entrepreneurship across computing and systems engineering.",
  },
  {
    title: "Research-Grade Problems",
    description:
      "Challenges rooted in active computer science research — from NLP and speech to image restoration.",
  },
  {
    title: "Global Academic Backing",
    description:
      "Backed by the trust behind the international COMSYS and ICDEC conferences (Springer LNNS).",
  },
  {
    title: "Cross-Campus Collaboration",
    description:
      "Student builders, faculty advisors, and mentors working together across institutions.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-white/10 bg-[#0C0C10] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeader
              index="02"
              eyebrow="About the Trust"
              title="Academic rigor. Engineered for real evaluation."
              description={`Founded in Kolkata in 2022 by seven academicians, ${eventMeta.organizer} oversees the international COMSYS and ICDEC conferences alongside technical hackathons and outreach.`}
            />
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
              COMSYS conferences have been hosted at{" "}
              <span className="font-medium text-[#FAFAFA]">
                Jalpaiguri Government Engineering College, NEHU, IIT Ropar, IIT
                Mandi, BITS Pilani (Goa), Warsaw University of Technology
                (Poland), and Škoda Auto University (Czech Republic)
              </span>
              . The 8th edition in 2027 is scheduled for{" "}
              <span className="font-medium text-[#E0BE53]">
                The Alan Turing Institute &amp; Linacre College, University of
                Oxford (UK)
              </span>
              .
            </p>
            <p className="mt-4 font-mono text-xs text-[#8B8B96]">
              {eventMeta.trustRegn} · Section 60 &amp; Rule 69, West Bengal Government
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/10">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE }}
                  className="bg-[#111115] p-6"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-4xl font-black tabular-nums text-[#E0BE53]">
                      {stat.value}
                    </span>
                    {stat.isTentative && (
                      <span className="font-mono text-[10px] text-[#8B8B96]">
                        Tentative
                      </span>
                    )}
                  </div>
                  <div className="mt-2 text-sm font-semibold text-[#FAFAFA]">
                    {stat.label}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#8B8B96]">
                    {stat.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-8 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE }}
            >
              <span className="font-mono text-xs font-bold tabular-nums text-[#2B8FD4]">
                /0{idx + 1}
              </span>
              <h3 className="mt-2.5 font-display text-lg font-bold text-[#FAFAFA]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
