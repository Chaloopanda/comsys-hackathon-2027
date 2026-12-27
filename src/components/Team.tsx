"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  featureFlags,
  teamMembers,
  trustLeadership,
} from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Team() {
  const showJury = featureFlags.juryRevealed && teamMembers.length > 0;

  return (
    <section id="team" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="08"
          eyebrow="Leadership"
          title="COMSYS Educational Trust."
          description="Publicly listed trustees from comsystrust.org. The 2027 problem-setters, mentors, and jury panel will be added once confirmed."
          align="center"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustLeadership.map((leader, idx) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE }}
              className="liquid-card flex flex-col rounded-2xl p-5"
            >
              <span className="font-mono text-[11px] font-bold text-[#E0BE53]">
                {leader.role}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-[#F1F7FC]">
                {leader.name}
              </h3>
              <p className="mt-1 flex-1 text-xs text-[#9EB8CC]">
                {leader.affiliation}
              </p>
              {leader.profileUrl && (
                <a
                  href={leader.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#38BDF8] hover:text-[#E0BE53]"
                >
                  Profile
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                </a>
              )}
            </motion.div>
          ))}

          <div className="liquid-card flex flex-col justify-between rounded-2xl border-dashed border-[#38BDF8]/40 p-5">
            <div>
              <span className="font-mono text-[11px] font-bold text-[#38BDF8]">
                2027 Edition
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-[#F1F7FC]">
                Problem-Setters &amp; Jury
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#9EB8CC]">
                Organizing leads, reviewers, and mentors will be listed here when
                confirmed.
              </p>
            </div>
            <span className="mt-4 font-mono text-xs font-bold text-[#E0BE53]">
              Announcing Soon
            </span>
          </div>
        </div>

        {showJury && (
          <div className="mt-14">
            <h3 className="mb-6 text-center font-display text-2xl font-bold text-[#F1F7FC]">
              2027 Committee &amp; Jury
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member) => (
                <div
                  key={`${member.name}-${member.role}`}
                  className="liquid-card rounded-2xl p-5"
                >
                  <span className="font-mono text-[11px] text-[#38BDF8]">
                    {member.category}
                  </span>
                  <h4 className="mt-2 font-display text-base font-bold text-[#F1F7FC]">
                    {member.name}
                  </h4>
                  <p className="mt-0.5 text-xs font-semibold text-[#E0BE53]">
                    {member.role}
                  </p>
                  <p className="mt-1 text-xs text-[#9EB8CC]">
                    {member.affiliation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
