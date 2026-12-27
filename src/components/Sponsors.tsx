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
    <section id="sponsors" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Sponsors & Partners"
          title="Back the 2027 cohort."
          description="Industry partners, research labs, GPU providers, and academic chapters are invited to collaborate."
        />

        {revealed ? (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sponsors.map((sponsor) => (
              <a
                key={sponsor.name}
                href={sponsor.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-card flex flex-col rounded-2xl p-6"
              >
                <span className="font-mono text-xs text-[#E0BE53]">
                  {sponsor.tier}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#F1F7FC]">
                  {sponsor.name}
                </h3>
                <p className="mt-1 text-sm text-[#B6CADB]">{sponsor.tagline}</p>
              </a>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {sponsorTiers.map((item, idx) => (
              <motion.div
                key={item.tier}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE }}
                className="liquid-card rounded-2xl p-6"
              >
                <span className="font-mono text-xs font-bold text-[#38BDF8]">
                  Open Tier · 2027
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#F1F7FC]">
                  {item.tier}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C3DAE8]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        )}

        {/* Bold Two-Color Riso Sponsor Callout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="mt-10 flex flex-col gap-6 rounded-3xl border border-white/40 bg-[#E0BE53] p-8 text-[#011523] lg:flex-row lg:items-center lg:justify-between lg:p-12"
          style={{
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.6), 9px 9px 0 rgba(0, 136, 204, 0.9)",
          }}
        >
          <div className="max-w-2xl">
            <h3 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              Sponsor COMSYS Hackathon 2027
            </h3>
            <p className="mt-3 text-base font-medium leading-relaxed text-[#011523]/80">
              Support student research, provide GPU or cloud credits, or partner on
              the upcoming Track 02 announcement.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={sponsorMailto}
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#011523] px-6 text-sm font-bold text-[#F1F7FC] transition-colors hover:bg-[#042A45]"
            >
              <Mail className="h-4 w-4 text-[#E0BE53]" strokeWidth={2} />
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
              className="inline-flex h-12 items-center gap-2 rounded-xl border-2 border-[#011523] px-6 text-sm font-bold text-[#011523] transition-colors hover:bg-[#011523]/10"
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
