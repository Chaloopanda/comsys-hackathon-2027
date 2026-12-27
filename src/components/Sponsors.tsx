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
    <section id="sponsors" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Sponsors and partners"
          title="Partner with COMSYS Educational Trust"
          description="Industry partners, research labs, cloud providers, and academic chapters are invited to support the 2027 edition."
        />

        {revealed ? (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sponsors.map((sponsor) => (
              <a
                key={sponsor.name}
                href={sponsor.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-card-interactive flex flex-col rounded-2xl p-6"
              >
                <span className="font-mono text-xs text-[#5d6e7e]">
                  {sponsor.tier}
                </span>
                <h3 className="mt-3 font-display text-xl font-medium text-[#0c1f30]">
                  {sponsor.name}
                </h3>
                <p className="mt-1 text-sm text-[#415262]">{sponsor.tagline}</p>
              </a>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-8 border-t border-[#0c1f30]/10 pt-10 lg:grid-cols-3">
            {sponsorTiers.map((item, idx) => (
              <motion.div
                key={item.tier}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE }}
              >
                <span className="font-mono text-xs text-[#5d6e7e]">
                  Open tier
                </span>
                <h3 className="mt-2 font-display text-xl font-medium text-[#0c1f30]">
                  {item.tier}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#415262]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mt-12 flex flex-col gap-6 rounded-2xl bg-[#0c1f30] p-8 text-white lg:flex-row lg:items-center lg:justify-between lg:p-10"
        >
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-normal tracking-[-0.015em] sm:text-3xl">
              Sponsor COMSYS Hackathon 2027
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#b8c4cf] sm:text-base">
              Support student research, provide GPU or cloud credits, or partner on
              the upcoming track announcement.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={sponsorMailto}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-white px-5 text-sm font-medium text-[#0c1f30] transition-colors duration-150 hover:bg-[#eef2f6]"
            >
              <Mail className="h-4 w-4" strokeWidth={1.5} />
              Email the trust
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
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/25 px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10"
            >
              {eventMeta.sponsorProspectusUrl ? "View prospectus" : "Request prospectus"}
              {eventMeta.sponsorProspectusUrl && (
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              )}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
