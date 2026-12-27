"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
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
  const [mobileOpen, setMobileOpen] = useState(false);
  const registrationUrl = getPrimaryRegistrationUrl();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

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
      {/* Pac-Man pellet progress bar */}
      <div className="relative h-1 w-full bg-[#011523]">
        <motion.div
          style={{ scaleX }}
          className="h-full origin-left bg-[#FFCC00]"
        />
      </div>

      {/* Trust utility strip */}
      <div className="border-b-2 border-dotted border-[#2A3FE5]/60 bg-[#00060D]/85 backdrop-blur-md">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-4 px-4 text-xs text-[#9EB8CC] sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 truncate">
            <span className="font-semibold text-[#FFCC00]">{eventMeta.motto}</span>
            <span className="hidden text-white/25 sm:inline">•</span>
            <a
              href={`mailto:${eventMeta.contactEmail}`}
              className="hidden transition-colors hover:text-[#FAFAFA] sm:inline"
            >
              {eventMeta.contactEmail}
            </a>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={eventMeta.organizerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#FFCC00]"
            >
              comsystrust.org
              <ExternalLink className="h-3 w-3" strokeWidth={1.75} />
            </a>
            <a
              href={eventMeta.conferenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 transition-colors hover:text-[#FFCC00] sm:inline-flex"
            >
              comsysconf.org
              <ExternalLink className="h-3 w-3" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>

      {/* Floating Arcade Glass Nav */}
      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
        <div className="liquid-glass flex h-16 items-center justify-between rounded-2xl px-4 sm:px-5">
          <a
            href="#top"
            className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00]"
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
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#C3DAE8] transition-colors hover:bg-[#2A3FE5]/25 hover:text-[#FFCC00]"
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
                className="btn-riso-gold inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm"
              >
                Register
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenNotify}
                className="btn-riso-gold inline-flex h-10 cursor-pointer items-center rounded-xl px-4 text-sm"
              >
                Get Notified
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border-2 border-dotted border-[#38BDF8]/50 bg-[#011523]/70 text-[#FAFAFA] hover:border-[#FFCC00] lg:hidden"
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
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: EASE }}
              className="liquid-glass mt-2 rounded-2xl p-4 lg:hidden"
            >
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex h-11 items-center rounded-xl px-3 text-sm font-medium text-[#FAFAFA] hover:bg-[#2A3FE5]/25"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-2 border-t-2 border-dotted border-[#2A3FE5]/50 pt-3">
                  {registrationUrl ? (
                    <a
                      href={registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="btn-riso-gold flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm"
                    >
                      Register
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onOpenNotify();
                      }}
                      className="btn-riso-gold flex h-11 w-full cursor-pointer items-center justify-center rounded-xl text-sm"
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
