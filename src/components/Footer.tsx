"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Globe, Mail, MapPin, ShieldCheck, X } from "lucide-react";
import { eventMeta } from "@/config/hackathon";
import { Logo } from "./Logo";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Tracks", href: "#tracks" },
  { label: "Past Editions", href: "#legacy" },
  { label: "Timeline", href: "#timeline" },
  { label: "Prizes", href: "#prizes" },
  { label: "Guidelines", href: "#guidelines" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "FAQ", href: "#faq" },
];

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
    <footer className="border-t-4 border-[#e0be53] bg-[#011523] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Trust Identity */}
          <div className="md:col-span-5">
            <Logo variant="light" />
            <p className="mt-4 max-w-md text-xs leading-relaxed text-slate-300">
              {eventMeta.trustRegn}
              <br />
              Under Section 60 and Rule 69 of West Bengal Government.
            </p>
            <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-300">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e0be53]" />
              <span>{eventMeta.registeredAddress}</span>
            </div>
            <a
              href={`mailto:${eventMeta.contactEmail}`}
              className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-[#e0be53] hover:underline"
            >
              <Mail className="h-4 w-4" />
              {eventMeta.contactEmail}
            </a>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#e0be53]">
              Quick Links
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-300">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Portals */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#e0be53]">
              Official Portals
            </h3>
            <div className="mt-4 space-y-2.5 text-sm">
              <a
                href={eventMeta.organizerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-200 hover:text-[#e0be53]"
              >
                <Globe className="h-4 w-4 text-[#0088cc]" />
                COMSYS Educational Trust (comsystrust.org)
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={eventMeta.conferenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-200 hover:text-[#e0be53]"
              >
                <Globe className="h-4 w-4 text-[#0088cc]" />
                COMSYS Conference (comsysconf.org)
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setCocOpen(true)}
              className="mt-5 inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-slate-300 underline decoration-white/25 underline-offset-4 hover:text-white"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#e0be53]" />
              Code of Conduct
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2027 {eventMeta.organizer}. All Rights Reserved.</p>
          <p className="font-mono">{eventMeta.motto}</p>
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
              onClick={() => setCocOpen(false)}
              className="absolute inset-0 bg-[#011523]/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 text-[#1f2937] shadow-2xl sm:p-7"
            >
              <button
                type="button"
                onClick={() => setCocOpen(false)}
                aria-label="Close Code of Conduct"
                className="absolute top-4 right-4 cursor-pointer rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-[#011523]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#026191]">
                <ShieldCheck className="h-4 w-4" />
                Academic &amp; Community Standards
              </div>
              <h3
                id="coc-modal-title"
                className="mt-2 font-display text-xl font-bold text-[#011523]"
              >
                Code of Conduct
              </h3>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#475569]">
                <p>
                  {eventMeta.name} upholds a respectful, inclusive, and fair academic
                  competition environment for all participants, faculty mentors, judges, and
                  coordinators.
                </p>
                <p>
                  Participants must submit honest, reproducible work, attribute open-source
                  libraries and pretrained checkpoints properly, and refrain from
                  plagiarism, label leakage, or disruptive behavior.
                </p>
                <p>
                  To report concerns confidentially, contact{" "}
                  <a
                    href={`mailto:${eventMeta.contactEmail}`}
                    className="font-semibold text-[#026191] underline"
                  >
                    {eventMeta.contactEmail}
                  </a>
                  .
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCocOpen(false)}
                className="mt-6 w-full cursor-pointer rounded-md bg-[#011523] py-2.5 text-sm font-semibold text-white hover:bg-[#026191]"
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
