"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { eventMeta } from "@/config/hackathon";
import { Logo } from "./Logo";

const quickLinks = [
  { label: "Tracks", href: "#tracks" },
  { label: "About", href: "#about" },
  { label: "Legacy", href: "#legacy" },
  { label: "Timeline", href: "#timeline" },
  { label: "Prizes", href: "#prizes" },
  { label: "Guidelines", href: "#guidelines" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "FAQ", href: "#faq" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Footer() {
  const [cocOpen, setCocOpen] = useState(false);

  useEffect(() => {
    if (!cocOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCocOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cocOpen]);

  return (
    <footer className="relative overflow-hidden bg-[#050507] text-[#C4C4CC]">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-md text-xs leading-relaxed text-[#8B8B96]">
              {eventMeta.trustRegn}
              <br />
              Under Section 60 and Rule 69 of West Bengal Government.
            </p>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#8B8B96]">
              {eventMeta.registeredAddress}
            </p>
            <a
              href={`mailto:${eventMeta.contactEmail}`}
              className="mt-4 inline-block font-mono text-xs font-semibold text-[#E0BE53] hover:underline"
            >
              {eventMeta.contactEmail}
            </a>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold text-[#FAFAFA]">
              Sections
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#A1A1AA] transition-colors hover:text-[#E0BE53]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold text-[#FAFAFA]">
              Official Portals
            </h3>
            <div className="mt-4 space-y-2.5 text-sm">
              <a
                href={eventMeta.organizerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#A1A1AA] transition-colors hover:text-[#E0BE53]"
              >
                COMSYS Educational Trust (comsystrust.org)
                <ExternalLink className="h-3.5 w-3.5 opacity-70" strokeWidth={1.5} />
              </a>
              <a
                href={eventMeta.conferenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#A1A1AA] transition-colors hover:text-[#E0BE53]"
              >
                COMSYS Conference (comsysconf.org)
                <ExternalLink className="h-3.5 w-3.5 opacity-70" strokeWidth={1.5} />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setCocOpen(true)}
              className="mt-6 cursor-pointer font-mono text-xs text-[#A1A1AA] underline decoration-white/25 underline-offset-4 hover:text-white"
            >
              Code of Conduct
            </button>
          </div>
        </div>

        {/* Monumental typographic watermark */}
        <div
          className="mt-12 select-none font-display text-[13vw] font-black leading-[0.82] tracking-[-0.05em] text-white/[0.04]"
          aria-hidden="true"
        >
          COMSYS &apos;27
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 font-mono text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>© 2027 {eventMeta.organizer}. All rights reserved.</p>
          <p>{eventMeta.motto}</p>
        </div>
      </div>

      {/* Code of Conduct Modal */}
      <AnimatePresence>
        {cocOpen && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="coc-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setCocOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="relative z-10 max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/15 bg-[#111115] p-6 text-[#FAFAFA] shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setCocOpen(false)}
                aria-label="Close Code of Conduct"
                className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/10 text-[#A1A1AA] hover:text-white"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>

              <p className="font-mono text-xs font-semibold text-[#E0BE53]">
                Community Standards
              </p>
              <h3
                id="coc-modal-title"
                className="mt-1 font-display text-2xl font-black"
              >
                Code of Conduct
              </h3>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#A1A1AA]">
                <p>
                  {eventMeta.name} upholds a respectful, inclusive, and fair academic
                  competition environment for all participants, faculty mentors, judges,
                  and coordinators.
                </p>
                <p>
                  Participants must submit original, reproducible work, attribute
                  open-source libraries and pretrained checkpoints properly, and avoid
                  plagiarism, label leakage, or disruptive behavior.
                </p>
                <p>
                  To report concerns confidentially, contact{" "}
                  <a
                    href={`mailto:${eventMeta.contactEmail}`}
                    className="font-semibold text-[#E0BE53] underline"
                  >
                    {eventMeta.contactEmail}
                  </a>
                  .
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCocOpen(false)}
                className="mt-6 h-10 w-full cursor-pointer rounded-md bg-[#E0BE53] text-sm font-bold text-[#09090B] hover:bg-[#ECD073]"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
