"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Menu, X } from "lucide-react";
import { eventMeta, getPrimaryRegistrationUrl } from "@/config/hackathon";
import { Logo } from "./Logo";

interface NavbarProps {
  onOpenNotify: () => void;
}

const navLinks = [
  { label: "Tracks", href: "#tracks" },
  { label: "About", href: "#about" },
  { label: "Legacy", href: "#legacy" },
  { label: "Timeline", href: "#timeline" },
  { label: "Prizes", href: "#prizes" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "FAQ", href: "#faq" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar({ onOpenNotify }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const registrationUrl = getPrimaryRegistrationUrl();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Crisp high-contrast trust utility bar */}
      <div className="border-b border-white/10 bg-[#050507] text-[#C4C4CC]">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-4 px-4 font-mono text-[11px] sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 truncate">
            <span className="font-medium text-[#E0BE53]">{eventMeta.motto}</span>
            <span className="hidden text-white/25 sm:inline">/</span>
            <a
              href={`mailto:${eventMeta.contactEmail}`}
              className="hidden transition-colors hover:text-white sm:inline"
            >
              {eventMeta.contactEmail}
            </a>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={eventMeta.organizerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#E0BE53]"
            >
              comsystrust.org
              <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
            </a>
            <a
              href={eventMeta.conferenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 transition-colors hover:text-[#E0BE53] sm:inline-flex"
            >
              comsysconf.org
              <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div
        className={`border-b transition-colors duration-200 ${
          scrolled
            ? "border-white/15 bg-[#09090B]/92 backdrop-blur-xl"
            : "border-white/8 bg-[#09090B]/80 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0BE53]"
            aria-label="COMSYS Hackathon 2027 Home"
          >
            <Logo />
          </a>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-[#C4C4CC] transition-colors hover:bg-white/[0.06] hover:text-[#FAFAFA]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center lg:flex">
            {registrationUrl ? (
              <a
                href={registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#E0BE53] px-4 text-sm font-bold text-[#09090B] transition-colors hover:bg-[#ECD073]"
              >
                Register
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenNotify}
                className="inline-flex h-9 cursor-pointer items-center rounded-md bg-[#E0BE53] px-4 text-sm font-bold text-[#09090B] transition-colors hover:bg-[#ECD073]"
              >
                Get Notified
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-white/15 text-[#FAFAFA] hover:bg-white/10 lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EASE }}
              className="border-t border-white/10 bg-[#09090B] lg:hidden"
            >
              <nav
                className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
                aria-label="Mobile navigation"
              >
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex h-11 items-center rounded-md px-3 text-sm font-medium text-[#FAFAFA] hover:bg-white/10"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-2 border-t border-white/10 pt-3">
                  {registrationUrl ? (
                    <a
                      href={registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#E0BE53] px-4 text-sm font-bold text-[#09090B]"
                    >
                      Register
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onOpenNotify();
                      }}
                      className="flex h-11 w-full cursor-pointer items-center justify-center rounded-md bg-[#E0BE53] px-4 text-sm font-bold text-[#09090B]"
                    >
                      Get Notified
                    </button>
                  )}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
