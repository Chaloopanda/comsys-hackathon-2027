"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, UserCheck, Users } from "lucide-react";
import {
  featureFlags,
  teamMembers,
  trustLeadership,
} from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

export function Team() {
  const showJury = featureFlags.juryRevealed && teamMembers.length > 0;

  return (
    <section
      id="team"
      className="scroll-mt-28 border-y border-slate-200 bg-[#f2f8f9] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Leadership & Jury"
          title="Guided by COMSYS Educational Trust."
          description="Official trustees of the COMSYS Educational Trust (sourced from comsystrust.org). The 2027 hackathon organizing committee, problem-setters, and jury roster will be announced shortly."
          align="center"
        />

        {/* Verified Trust Leadership Grid */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustLeadership.map((leader, idx) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="academic-card flex flex-col rounded-xl p-5"
            >
              <span className="inline-flex w-fit rounded bg-[#011523] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#e0be53]">
                {leader.role}
              </span>
              <h3 className="mt-3 font-display text-base font-bold text-[#011523]">
                {leader.name}
              </h3>
              <p className="mt-1 flex-1 text-xs text-slate-500">
                {leader.affiliation}
              </p>
              {leader.profileUrl && (
                <a
                  href={leader.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#026191] hover:underline"
                >
                  Trust Profile
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </motion.div>
          ))}

          {/* 8th slot: 2027 Hackathon Committee Status */}
          <div className="flex flex-col justify-between rounded-xl border border-dashed border-[#026191]/40 bg-white/80 p-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded bg-sky-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#026191] ring-1 ring-sky-200">
                <Users className="h-3 w-3" />
                2027 Edition
              </span>
              <h3 className="mt-3 font-display text-base font-bold text-[#011523]">
                Problem-Setters &amp; Jury
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Student coordinators, mentors, and judges for COMSYS Hackathon 2027 will
                be listed here once confirmed.
              </p>
            </div>
            <span className="mt-3 font-mono text-[11px] font-semibold text-amber-800">
              Announcing Soon
            </span>
          </div>
        </div>

        {/* Optional full 2027 Jury Roster when revealed */}
        {showJury && (
          <div className="mt-12">
            <h3 className="mb-5 text-center font-display text-xl font-bold text-[#011523]">
              2027 Organizing Committee, Mentors &amp; Jury
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member) => (
                <div
                  key={`${member.name}-${member.role}`}
                  className="academic-card rounded-xl p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#f2f8f9] text-[#026191]">
                      <UserCheck className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[10px] uppercase text-slate-500">
                      {member.category}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-base font-bold text-[#011523]">
                    {member.name}
                  </h4>
                  <p className="text-xs font-semibold text-[#026191]">{member.role}</p>
                  <p className="mt-1 text-xs text-slate-500">{member.affiliation}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
