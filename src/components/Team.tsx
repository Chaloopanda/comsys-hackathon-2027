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
    <section
      id="team"
      className="scroll-mt-20 border-b border-white/10 bg-[#0C0C10] py-20 sm:py-28"
    >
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
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.03, ease: EASE }}
              className="stage-panel-hover flex flex-col rounded-xl p-5"
            >
              <span className="font-mono text-[11px] font-semibold text-[#E0BE53]">
                {leader.role}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-[#FAFAFA]">
                {leader.name}
              </h3>
              <p className="mt-1 flex-1 text-xs text-[#8B8B96]">
                {leader.affiliation}
              </p>
              {leader.profileUrl && (
                <a
                  href={leader.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#C4C4CC] transition-colors hover:text-[#E0BE53]"
                >
                  Profile
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              )}
            </motion.div>
          ))}

          <div className="flex flex-col justify-between rounded-xl border border-dashed border-white/25 bg-[#111115]/50 p-5">
            <div>
              <span className="font-mono text-[11px] font-semibold text-[#2B8FD4]">
                2027 Edition
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-[#FAFAFA]">
                Problem-Setters &amp; Jury
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#8B8B96]">
                Organizing leads, reviewers, and mentors will be listed here when
                confirmed.
              </p>
            </div>
            <span className="mt-4 font-mono text-xs text-[#E0BE53]">
              Announcing Soon
            </span>
          </div>
        </div>

        {showJury && (
          <div className="mt-14">
            <h3 className="mb-6 text-center font-display text-2xl font-bold text-[#FAFAFA]">
              2027 Committee &amp; Jury
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member) => (
                <div
                  key={`${member.name}-${member.role}`}
                  className="stage-panel rounded-xl p-5"
                >
                  <span className="font-mono text-[11px] text-[#8B8B96]">
                    {member.category}
                  </span>
                  <h4 className="mt-2 font-display text-base font-bold text-[#FAFAFA]">
                    {member.name}
                  </h4>
                  <p className="mt-0.5 text-xs font-medium text-[#E0BE53]">
                    {member.role}
                  </p>
                  <p className="mt-1 text-xs text-[#8B8B96]">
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
