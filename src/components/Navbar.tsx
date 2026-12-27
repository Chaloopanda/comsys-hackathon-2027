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
  { label: "About", href: "#about" },
  { label: "Tracks", href: "#tracks" },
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
    const handleScroll = () => setScrolled(window.scrollY > 32);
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
      {/* Quiet ink utility strip */}
      <div className="bg-[#0c1f30] text-[#dce4ec]">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-4 px-4 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 truncate">
            <span className="truncate text-[#e6e0cc]">{eventMeta.motto}</span>
            <span className="hidden text-[#5d6e7e] sm:inline" aria-hidden="true">
              /
            </span>
            <a
              href={`mailto:${eventMeta.contactEmail}`}
              className="hidden transition-colors duration-150 hover:text-white sm:inline"
            >
              {eventMeta.contactEmail}
            </a>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={eventMeta.organizerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-white"
            >
              comsystrust.org
              <ExternalLink className="h-3 w-3 opacity-70" strokeWidth={1.5} />
            </a>
            <a
              href={eventMeta.conferenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 transition-colors duration-150 hover:text-white sm:inline-flex"
            >
              comsysconf.org
              <ExternalLink className="h-3 w-3 opacity-70" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div
        className={`border-b bg-white/95 backdrop-blur-md transition-colors duration-150 ${
          scrolled ? "border-[#0c1f30]/12" : "border-[#0c1f30]/8"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5b8a]"
            aria-label="COMSYS Hackathon 2027 Home"
          >
            <Logo variant="dark" />
          </a>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#415262] transition-colors duration-150 hover:bg-[#eef2f6] hover:text-[#0c1f30] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5b8a]"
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
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0c1f30] px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0b5b8a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5b8a]"
              >
                Register
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenNotify}
                className="inline-flex h-9 cursor-pointer items-center rounded-lg bg-[#0c1f30] px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0b5b8a] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5b8a]"
              >
                Get notified
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#0c1f30]/12 text-[#0c1f30] transition-colors duration-150 hover:bg-[#eef2f6] lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EASE }}
              className="border-t border-[#0c1f30]/8 bg-white lg:hidden"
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
                    className="flex h-11 items-center rounded-lg px-3 text-sm font-medium text-[#0f1d2a] hover:bg-[#eef2f6]"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-2 border-t border-[#0c1f30]/8 pt-3">
                  {registrationUrl ? (
                    <a
                      href={registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0c1f30] px-4 text-sm font-medium text-white"
                    >
                      Register
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onOpenNotify();
                      }}
                      className="flex h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-[#0c1f30] px-4 text-sm font-medium text-white"
                    >
                      Get notified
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
