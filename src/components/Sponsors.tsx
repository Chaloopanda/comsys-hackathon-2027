"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  eventMeta,
  featureFlags,
  sponsors,
  sponsorTiers,
} from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Sponsors() {
  const revealed = featureFlags.sponsorsRevealed && sponsors.length > 0;
  const sponsorMailto = `mailto:${eventMeta.sponsorEmail}?subject=${encodeURIComponent(
    `Sponsorship Inquiry — ${eventMeta.name}`
  )}`;

  return (
    <section
      id="sponsors"
      className="scroll-mt-20 border-b border-white/10 bg-[#09090B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Sponsors & Partners"
          title="Back the 2027 cohort."
          description="Industry partners, research labs, GPU providers, and academic chapters are invited to collaborate."
        />

        {revealed ? (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sponsors.map((sponsor) => (
              <a
                key={sponsor.name}
                href={sponsor.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="stage-panel-hover flex flex-col rounded-2xl p-6"
              >
                <span className="font-mono text-xs text-[#E0BE53]">
                  {sponsor.tier}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#FAFAFA]">
                  {sponsor.name}
                </h3>
                <p className="mt-1 text-sm text-[#A1A1AA]">{sponsor.tagline}</p>
              </a>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-6 border-t border-white/10 pt-10 lg:grid-cols-3">
            {sponsorTiers.map((item, idx) => (
              <motion.div
                key={item.tier}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE }}
                className="stage-panel rounded-2xl p-6"
              >
                <span className="font-mono text-xs text-[#E0BE53]">
                  Open Tier · 2027
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#FAFAFA]">
                  {item.tier}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        )}

        {/* High-impact Gold callout band */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="mt-12 flex flex-col gap-6 rounded-2xl bg-[#E0BE53] p-8 text-[#09090B] lg:flex-row lg:items-center lg:justify-between lg:p-12"
        >
          <div className="max-w-2xl">
            <h3 className="font-display text-3xl font-black tracking-[-0.03em] sm:text-4xl">
              Sponsor COMSYS Hackathon 2027
            </h3>
            <p className="mt-3 text-base font-medium leading-relaxed text-[#09090B]/80">
              Support student research, provide GPU or cloud credits, or partner on
              the upcoming Track 02 announcement.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={sponsorMailto}
              className="inline-flex h-12 items-center gap-2 rounded-md bg-[#09090B] px-6 text-sm font-bold text-[#FAFAFA] transition-colors hover:bg-[#1E1E24]"
            >
              <Mail className="h-4 w-4 text-[#E0BE53]" strokeWidth={1.75} />
              Email the Trust
            </a>
            <a
              href={
                eventMeta.sponsorProspectusUrl ??
                `mailto:${eventMeta.sponsorEmail}?subject=${encodeURIComponent(
                  `Requesting Prospectus — ${eventMeta.name}`
                )}`
              }
              target={eventMeta.sponsorProspectusUrl ? "_blank" : undefined}
              rel={eventMeta.sponsorProspectusUrl ? "noopener noreferrer" : undefined}
              className="inline-flex h-12 items-center gap-2 rounded-md border-2 border-[#09090B] px-6 text-sm font-bold text-[#09090B] transition-colors hover:bg-[#09090B]/10"
            >
              {eventMeta.sponsorProspectusUrl ? "View Prospectus" : "Request Prospectus"}
              {eventMeta.sponsorProspectusUrl && (
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              )}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
