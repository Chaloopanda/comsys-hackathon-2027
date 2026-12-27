"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Handshake, Mail } from "lucide-react";
import {
  eventMeta,
  featureFlags,
  sponsors,
  sponsorTiers,
} from "@/config/hackathon";
import { SectionHeader } from "./SectionHeader";

export function Sponsors() {
  const revealed = featureFlags.sponsorsRevealed && sponsors.length > 0;
  const sponsorMailto = `mailto:${eventMeta.sponsorEmail}?subject=${encodeURIComponent(
    `Sponsorship Inquiry — ${eventMeta.name}`
  )}`;

  return (
    <section id="sponsors" className="scroll-mt-28 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Sponsors & Partners"
          title="Collaborate with COMSYS Educational Trust."
          description="Industry partners, research labs, cloud/GPU providers, and academic chapters are invited to support COMSYS Hackathon 2027."
        />

        {revealed ? (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sponsors.map((sponsor) => (
              <a
                key={sponsor.name}
                href={sponsor.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="academic-card academic-card-hover flex flex-col items-center rounded-xl p-6 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#011523] font-display text-lg font-bold text-[#e0be53]">
                  {sponsor.monogram}
                </div>
                <span className="mt-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#026191]">
                  {sponsor.tier}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-[#011523]">
                  {sponsor.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{sponsor.tagline}</p>
              </a>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {sponsorTiers.map((item, idx) => (
              <motion.div
                key={item.tier}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-xl border border-dashed border-slate-300 bg-[#f8fafc] p-6"
              >
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#026191]">
                  Open Tier • 2027
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#011523]">
                  {item.tier}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-8 overflow-hidden rounded-xl border-l-4 border-l-[#e0be53] bg-[#011523] p-7 text-white shadow-lg sm:p-9"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#e0be53]">
                <Handshake className="h-4 w-4" />
                Partner With Us
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Sponsor COMSYS Hackathon 2027
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
                Connect with talented ML/DL and systems students, support prizes or GPU
                compute credits, and partner with an established academic trust.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={sponsorMailto}
                className="inline-flex items-center gap-2 rounded-md bg-[#e0be53] px-5 py-3 text-sm font-bold text-[#011523] transition-colors hover:bg-[#ecd073]"
              >
                <Mail className="h-4 w-4" />
                Email the Trust
              </a>
              {eventMeta.sponsorProspectusUrl ? (
                <a
                  href={eventMeta.sponsorProspectusUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
                >
                  <FileText className="h-4 w-4" />
                  Prospectus
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <a
                  href={`mailto:${eventMeta.sponsorEmail}?subject=${encodeURIComponent(
                    `Requesting Sponsorship Prospectus — ${eventMeta.name}`
                  )}`}
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
                >
                  <FileText className="h-4 w-4" />
                  Request Prospectus
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
