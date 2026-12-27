import React from "react";
import { ArrowUpRight } from "lucide-react";
import { featureFlags, teamMembers, trustLeadership } from "@/config/hackathon";

export function Team() {
  const showJury = featureFlags.juryRevealed && teamMembers.length > 0;

  return (
    <section
      id="team"
      className="border-t border-[#292929] bg-[#111111] py-20 sm:py-24 lg:py-28"
    >
      <div className="editorial-shell">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.0] font-semibold tracking-[-0.035em] text-[#F5F3EE]">
              Leadership
            </h2>
          </div>
          <p className="max-w-[44ch] text-[15px] leading-[1.6] text-[#A6A6A6] lg:col-span-5">
            Trustees of COMSYS Educational Trust. The 2027 problem-setting
            committee, mentors, and jury roster will be published when
            confirmed.
          </p>
        </div>

        {/* Cleanly typeset directory — zero fake portraits */}
        <ul className="mt-14 divide-y divide-[#292929] border-t border-b border-[#292929]">
          {trustLeadership.map((member) => (
            <li
              key={member.name}
              className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <span className="font-mono text-[12px] tracking-[0.03em] text-[#C6A55B] sm:col-span-3">
                {member.role}
              </span>
              <span className="font-display text-[20px] font-medium tracking-[-0.015em] text-[#F5F3EE] sm:col-span-5">
                {member.name}
              </span>
              <span className="sm:col-span-4 sm:text-right">
                {member.profileUrl ? (
                  <a
                    href={member.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 text-[13px] font-medium text-[#A6A6A6] underline decoration-[#292929] underline-offset-4 transition-colors hover:text-[#E8BD54] hover:decoration-[#E8BD54]"
                  >
                    {member.profileLabel ?? "Official profile"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-[13px] text-[#898989]">
                    {member.affiliation}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>

        {showJury && (
          <div className="mt-14">
            <h3 className="font-mono text-[12px] tracking-[0.04em] text-[#C6A55B]">
              2027 Committee &amp; Jury
            </h3>
            <ul className="mt-4 divide-y divide-[#292929] border-t border-b border-[#292929]">
              {teamMembers.map((person) => (
                <li
                  key={person.name}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono text-[12px] text-[#898989] sm:col-span-3">
                    {person.category}
                  </span>
                  <span className="font-display text-[20px] font-medium text-[#F5F3EE] sm:col-span-5">
                    {person.name}
                  </span>
                  <span className="text-[14px] text-[#A6A6A6] sm:col-span-4 sm:text-right">
                    {person.role} · {person.affiliation}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
