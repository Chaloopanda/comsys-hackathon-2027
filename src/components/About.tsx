"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Lightbulb, Users } from "lucide-react";
import { eventMeta, stats } from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const missionCards = [
  {
    icon: Lightbulb,
    title: "Continual Innovation",
    description:
      "Promoting creativity, research, and entrepreneurship in Computing and Systems to improve quality of life.",
  },
  {
    icon: BookOpen,
    title: "Research-Grade Problems",
    description:
      "Curated challenges rooted in active computer science research — from NLP and speech to image restoration.",
  },
  {
    icon: GraduationCap,
    title: "Academic Ecosystem",
    description:
      "Backed by the organizers of the international COMSYS and ICDEC conference series (Springer LNNS).",
  },
  {
    icon: Users,
    title: "Community & Mentorship",
    description:
      "Bringing together student builders, faculty researchers, and industry mentors across institutions.",
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-28 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="About the Trust & Event"
              title="Vision rooted in academic excellence and applied computing."
              description={`Established in 2022 in Kolkata by seven academicians, ${eventMeta.organizer} oversees the international COMSYS and ICDEC conferences alongside technical hackathons, student outreach, and skill-building programs.`}
            />
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#475569]">
              The COMSYS International Conference series has been hosted at{" "}
              <span className="font-semibold text-[#011523]">
                Jalpaiguri Government Engineering College, NEHU, IIT Ropar, IIT Mandi, BITS
                Pilani (Goa), Warsaw University of Technology (Poland), and Škoda Auto
                University (Czech Republic)
              </span>
              , with the 8th edition (COMSYS 2027) scheduled for{" "}
              <span className="font-semibold text-[#011523]">
                The Alan Turing Institute &amp; Linacre College, University of Oxford (UK)
              </span>
              .
            </p>
            <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-md border border-slate-200 bg-[#f2f8f9] px-3.5 py-2 font-mono text-[11px] text-[#011523]">
              <span>{eventMeta.trustRegn}</span>
              <span className="text-slate-400">•</span>
              <span>West Bengal Government</span>
            </div>
          </div>

          {/* Snapshot metrics */}
          <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="academic-card rounded-xl border-t-[3px] border-t-[#026191] p-4 sm:p-5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-2xl font-bold text-[#011523] sm:text-3xl">
                    {stat.value}
                  </span>
                  {stat.isTentative && (
                    <span className="rounded bg-amber-50 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase text-amber-800 ring-1 ring-amber-200">
                      Tentative
                    </span>
                  )}
                </div>
                <div className="mt-1 text-xs font-bold uppercase tracking-wider text-[#026191]">
                  {stat.label}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  {stat.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4 mission pillars */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {missionCards.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="academic-card academic-card-hover rounded-xl p-5"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#f2f8f9] text-[#026191] ring-1 ring-sky-200">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-[#011523]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
