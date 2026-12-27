"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Globe, Mail, MapPin, ShieldCheck, X } from "lucide-react";
import { eventMeta } from "@/config/hackathon";
import { Logo } from "./Logo";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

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

          {/* Official Portals & Maintainer */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#e0be53]">
              Official Portals &amp; Links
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
              <a
                href={eventMeta.developerGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-200 hover:text-[#e0be53]"
              >
                <GithubIcon className="h-4 w-4 text-[#e0be53]" />
                GitHub — {eventMeta.developerName}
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
          <p className="font-mono">
            {eventMeta.motto} •{" "}
            <a
              href={eventMeta.developerGithubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-[#e0be53]"
            >
              github.com/Chaloopanda
            </a>
          </p>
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
