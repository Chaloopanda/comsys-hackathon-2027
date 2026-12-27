"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { eventMeta } from "@/config/hackathon";
import { Logo } from "./Logo";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Tracks", href: "#tracks" },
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
    <footer className="bg-[#0c1f30] text-[#dce4ec]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo variant="light" />
            <p className="mt-5 max-w-md text-xs leading-relaxed text-[#b8c4cf]">
              {eventMeta.trustRegn}
              <br />
              Under Section 60 and Rule 69 of West Bengal Government.
            </p>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#b8c4cf]">
              {eventMeta.registeredAddress}
            </p>
            <a
              href={`mailto:${eventMeta.contactEmail}`}
              className="mt-4 inline-block text-xs font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors duration-150 hover:decoration-white"
            >
              {eventMeta.contactEmail}
            </a>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-medium text-[#b8c4cf]">Sections</h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#dce4ec] transition-colors duration-150 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-medium text-[#b8c4cf]">Official portals</h3>
            <div className="mt-4 space-y-2.5 text-sm">
              <a
                href={eventMeta.organizerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#dce4ec] transition-colors duration-150 hover:text-white"
              >
                COMSYS Educational Trust (comsystrust.org)
                <ExternalLink className="h-3.5 w-3.5 opacity-70" strokeWidth={1.5} />
              </a>
              <a
                href={eventMeta.conferenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#dce4ec] transition-colors duration-150 hover:text-white"
              >
                COMSYS Conference (comsysconf.org)
                <ExternalLink className="h-3.5 w-3.5 opacity-70" strokeWidth={1.5} />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setCocOpen(true)}
              className="mt-6 cursor-pointer text-xs text-[#b8c4cf] underline decoration-white/25 underline-offset-4 transition-colors duration-150 hover:text-white"
            >
              Code of conduct
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#9fb0bf] sm:flex-row sm:items-center">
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
              className="absolute inset-0 bg-[#0c1f30]/55 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="relative z-10 max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#0c1f30]/12 bg-white p-6 text-[#0f1d2a] shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setCocOpen(false)}
                aria-label="Close Code of Conduct"
                className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#5d6e7e] hover:bg-[#eef2f6] hover:text-[#0c1f30]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <p className="text-xs font-medium text-[#0b5b8a]">
                Community standards
              </p>
              <h3
                id="coc-modal-title"
                className="mt-1 font-display text-2xl font-medium text-[#0c1f30]"
              >
                Code of conduct
              </h3>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#415262]">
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
                  To report concerns confidentially, email{" "}
                  <a
                    href={`mailto:${eventMeta.contactEmail}`}
                    className="font-medium text-[#0b5b8a] underline"
                  >
                    {eventMeta.contactEmail}
                  </a>
                  .
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCocOpen(false)}
                className="mt-6 h-10 w-full cursor-pointer rounded-lg bg-[#0c1f30] text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0b5b8a]"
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
