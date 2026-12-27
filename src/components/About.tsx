"use client";

import React from "react";
import { motion } from "framer-motion";
import { eventMeta, stats } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

const pillars = [
  {
    title: "Continual innovation",
    description:
      "Supporting research, creativity, and entrepreneurship across computing and systems engineering.",
  },
  {
    title: "Research-grounded problems",
    description:
      "Challenges drawn from active computer science tasks — from NLP and speech to image restoration.",
  },
  {
    title: "International academic backing",
    description:
      "Organized by the trust behind the COMSYS and ICDEC conferences (Springer LNNS proceedings).",
  },
  {
    title: "Cross-institution participation",
    description:
      "Open to student builders, faculty advisors, and mentors collaborating across campuses.",
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="About the trust"
              title="Academic rigor paired with applied systems work"
              description={`Founded in Kolkata in 2022 by seven academicians, ${eventMeta.organizer} oversees the international COMSYS and ICDEC conference series alongside student hackathons and technical outreach.`}
            />
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#415262]">
              Previous COMSYS conferences have been hosted at Jalpaiguri Government
              Engineering College, NEHU, IIT Ropar, IIT Mandi, BITS Pilani (Goa),
              Warsaw University of Technology (Poland), and Škoda Auto University
              (Czech Republic). The 8th edition in 2027 is scheduled for The Alan
              Turing Institute and Linacre College, University of Oxford (UK).
            </p>
            <p className="mt-4 font-mono text-xs text-[#5d6e7e]">
              {eventMeta.trustRegn} · Section 60 &amp; Rule 69, West Bengal Government
            </p>
          </div>

          {/* Hairline-divided metrics */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#0c1f30]/10 bg-[#f6f8fa]">
              <div className="grid grid-cols-2 divide-x divide-y divide-[#0c1f30]/8">
                {stats.map((stat, idx) => (
                  <motion.div
                    key={stat.id}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE }}
                    className="p-6"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-3xl font-medium tabular-nums text-[#0c1f30]">
                        {stat.value}
                      </span>
                      {stat.isTentative && (
                        <span className="text-xs text-[#5d6e7e]">Tentative</span>
                      )}
                    </div>
                    <div className="mt-2 text-sm font-medium text-[#0c1f30]">
                      {stat.label}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5d6e7e]">
                      {stat.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clean border-top pillars */}
        <div className="mt-16 grid gap-8 border-t border-[#0c1f30]/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE }}
            >
              <span className="font-mono text-xs tabular-nums text-[#5d6e7e]">
                0{idx + 1}
              </span>
              <h3 className="mt-2 font-display text-lg font-medium text-[#0c1f30]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#415262]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
