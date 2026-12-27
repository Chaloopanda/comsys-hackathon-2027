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
      className="scroll-mt-24 border-y border-[#0c1f30]/8 bg-[#f6f8fa] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Trust leadership"
          title="Guided by COMSYS Educational Trust"
          description="Trustees publicly listed on comsystrust.org. The 2027 problem-setters, mentors, and jury panel will be added once confirmed."
          align="center"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustLeadership.map((leader, idx) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.03, ease: EASE }}
              className="editorial-card flex flex-col rounded-xl p-5"
            >
              <span className="text-xs font-medium text-[#0b5b8a]">
                {leader.role}
              </span>
              <h3 className="mt-2 font-display text-lg font-medium text-[#0c1f30]">
                {leader.name}
              </h3>
              <p className="mt-1 flex-1 text-xs text-[#5d6e7e]">
                {leader.affiliation}
              </p>
              {leader.profileUrl && (
                <a
                  href={leader.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#415262] transition-colors duration-150 hover:text-[#0b5b8a]"
                >
                  Profile
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              )}
            </motion.div>
          ))}

          <div className="flex flex-col justify-between rounded-xl border border-dashed border-[#0c1f30]/20 bg-white/70 p-5">
            <div>
              <span className="text-xs font-medium text-[#9a7a22]">
                2027 edition
              </span>
              <h3 className="mt-2 font-display text-lg font-medium text-[#0c1f30]">
                Problem-setters and jury
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5d6e7e]">
                Organizing leads, reviewers, and mentors will be listed here when
                confirmed.
              </p>
            </div>
            <span className="mt-4 font-mono text-xs text-[#5d6e7e]">
              Announcing soon
            </span>
          </div>
        </div>

        {showJury && (
          <div className="mt-12">
            <h3 className="mb-6 text-center font-display text-2xl font-medium text-[#0c1f30]">
              2027 committee and jury
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member) => (
                <div
                  key={`${member.name}-${member.role}`}
                  className="editorial-card rounded-xl p-5"
                >
                  <span className="text-xs text-[#5d6e7e]">
                    {member.category}
                  </span>
                  <h4 className="mt-2 font-display text-base font-medium text-[#0c1f30]">
                    {member.name}
                  </h4>
                  <p className="mt-0.5 text-xs font-medium text-[#0b5b8a]">
                    {member.role}
                  </p>
                  <p className="mt-1 text-xs text-[#5d6e7e]">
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
