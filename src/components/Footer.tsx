"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import {
  eventMeta,
  getPrimaryRegistrationUrl,
  photoCredits,
} from "@/config/hackathon";

interface FooterProps {
  onOpenNotify: () => void;
}

const FOOTER_NAV = [
  { label: "Challenges", href: "#tracks" },
  { label: "Participation", href: "#eligibility" },
  { label: "Timeline", href: "#timeline" },
  { label: "Rules & Evaluation", href: "#guidelines" },
  { label: "Prizes", href: "#prizes" },
  { label: "Past Editions", href: "#legacy" },
  { label: "About COMSYS", href: "#about" },
  { label: "Leadership", href: "#team" },
  { label: "FAQ", href: "#faq" },
];

export function Footer({ onOpenNotify }: FooterProps) {
  const [conductOpen, setConductOpen] = useState(false);
  const registrationUrl = getPrimaryRegistrationUrl();

  useEffect(() => {
    if (!conductOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setConductOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [conductOpen]);

  return (
    <footer className="border-t border-[#292929] bg-[#090909] text-[#F5F3EE]">
      {/* Final notification callout band */}
      <div className="editorial-shell py-16 sm:py-20">
        <div className="flex flex-col justify-between gap-8 border-b border-[#292929] pb-16 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[12px] tracking-[0.04em] text-[#C6A55B]">
              {eventMeta.editionLabel} · {eventMeta.registrationStatus}
            </p>
            <h2 className="mt-3 max-w-[18ch] font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[#F5F3EE]">
              Receive official launch dates when announced
            </h2>
          </div>

          {registrationUrl ? (
            <a
              href={registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 shrink-0 items-center justify-center gap-3 rounded-[3px] bg-[#E8BD54] px-6 text-[15px] font-semibold text-[#090909] transition-colors hover:bg-[#F2CB6B]"
            >
              Register now
              <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenNotify}
              className="group inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-3 rounded-[3px] bg-[#E8BD54] px-6 text-[15px] font-semibold text-[#090909] transition-colors hover:bg-[#F2CB6B]"
            >
              Notify me
              <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          )}
        </div>

        {/* Publication metadata grid */}
        <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <p className="font-mono text-[12px] tracking-[0.03em] text-[#C6A55B]">
              {eventMeta.organizer}
            </p>
            <p className="text-[14px] text-[#A6A6A6]">
              &ldquo;{eventMeta.motto}&rdquo;
            </p>
            <p className="max-w-[44ch] text-[13px] leading-relaxed text-[#898989]">
              {eventMeta.trustRegn}
            </p>
            <p className="max-w-[44ch] text-[13px] leading-relaxed text-[#898989]">
              {eventMeta.registeredAddress}
            </p>
            <p className="pt-1">
              <a
                href={`mailto:${eventMeta.contactEmail}`}
                className="text-[14px] font-medium text-[#F5F3EE] underline decoration-[#292929] underline-offset-4 transition-colors hover:text-[#E8BD54] hover:decoration-[#E8BD54]"
              >
                {eventMeta.contactEmail}
              </a>
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[12px] tracking-[0.03em] text-[#898989]">
              Sections
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[14px]">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#A6A6A6] transition-colors hover:text-[#E8BD54]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[12px] tracking-[0.03em] text-[#898989]">
              Official portals
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <a
                  href={eventMeta.organizerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#A6A6A6] transition-colors hover:text-[#E8BD54]"
                >
                  comsystrust.org
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={eventMeta.conferenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#A6A6A6] transition-colors hover:text-[#E8BD54]"
                >
                  comsysconf.org
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setConductOpen(true)}
                  className="cursor-pointer text-[#A6A6A6] underline decoration-[#292929] underline-offset-4 transition-colors hover:text-[#E8BD54] hover:decoration-[#E8BD54]"
                >
                  Code of Conduct
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Photography credits & ShareAlike licences */}
        <div className="border-t border-[#292929] py-8">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-mono text-[12px] tracking-[0.03em] text-[#A6A6A6] transition-colors hover:text-[#E8BD54]">
              <span>Photography credits &amp; licences (Wikimedia Commons)</span>
              <span aria-hidden="true" className="text-[16px] text-[#E8BD54]">
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">−</span>
              </span>
            </summary>
            <div className="mt-5 grid grid-cols-1 gap-4 text-[13px] leading-relaxed text-[#898989] md:grid-cols-2">
              {photoCredits.map((credit) => (
                <p key={credit.id} className="border-l border-[#292929] pl-4">
                  <a
                    href={credit.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#F5F3EE] underline decoration-[#292929] underline-offset-3 hover:text-[#E8BD54] hover:decoration-[#E8BD54]"
                  >
                    {credit.title}
                  </a>{" "}
                  by {credit.author} ·{" "}
                  <a
                    href={credit.licenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C6A55B] underline decoration-[#292929] underline-offset-3 hover:text-[#E8BD54]"
                  >
                    {credit.licence}
                  </a>
                  . {credit.modification} Adapted images share their respective
                  source licences.
                </p>
              ))}
            </div>
          </details>
        </div>

        {/* Full-width monumental publication wordmark */}
        <div className="overflow-hidden border-t border-[#292929] pt-8 pb-4">
          <p
            aria-hidden="true"
            className="text-center font-display text-[clamp(3.2rem,14.2vw,13.5rem)] leading-[0.84] font-semibold tracking-[-0.055em] text-[#F5F3EE] select-none"
          >
            COMSYS <span className="text-[#E8BD54]">&rsquo;27</span>
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 pt-4 pb-8 text-[12px] text-[#898989] sm:flex-row sm:items-center">
          <p>© 2027 {eventMeta.organizer}</p>
          <p>Kolkata, West Bengal · Hackathon venue to be announced</p>
        </div>
      </div>

      {/* Code of Conduct modal */}
      {conductOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="coc-title"
        >
          <div
            onClick={() => setConductOpen(false)}
            className="absolute inset-0 bg-black/80"
          />
          <div className="relative z-10 w-full max-w-[480px] border border-[#292929] bg-[#111111] p-6 text-[#F5F3EE] sm:p-8">
            <button
              type="button"
              onClick={() => setConductOpen(false)}
              aria-label="Close Code of Conduct"
              className="absolute top-4 right-4 grid h-11 w-11 cursor-pointer place-items-center text-[#A6A6A6] hover:text-[#F5F3EE]"
            >
              <X className="h-5 w-5" />
            </button>

            <h3
              id="coc-title"
              className="font-display text-[24px] font-semibold tracking-[-0.02em]"
            >
              Code of Conduct
            </h3>
            <ul className="mt-5 space-y-3 text-[15px] leading-[1.6] text-[#A6A6A6]">
              <li>
                Treat participants, mentors, reviewers, and organizers with
                respect regardless of background or experience level.
              </li>
              <li>
                Submit only original, reproducible work. Cite all external
                libraries, pretrained checkpoints, and reference datasets.
              </li>
              <li>
                Harassment, plagiarism, data leakage, or metric manipulation
                results in immediate disqualification.
              </li>
              <li>
                Report concerns to{" "}
                <a
                  href={`mailto:${eventMeta.contactEmail}`}
                  className="text-[#E8BD54] underline underline-offset-4"
                >
                  {eventMeta.contactEmail}
                </a>
                .
              </li>
            </ul>
          </div>
        </div>
      )}
    </footer>
  );
}
