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
    stiffness: 260,
    damping: 34,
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
      <div className="h-[2px] w-full bg-white/[0.04]">
        <motion.div
          style={{ scaleX }}
          className="h-full origin-left bg-[#E0BE53]"
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
        <div className="liquid-glass flex h-14 items-center justify-between rounded-2xl px-4 sm:px-5">
          <a
            href="#top"
            className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0BE53]"
            aria-label="COMSYS Hackathon 2027 Home"
          >
            <Logo />
          </a>

          <nav
            className="hidden items-center gap-0.5 lg:flex"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-1.5 text-[13px] font-medium text-[#A7B8C9] transition-colors hover:bg-white/[0.07] hover:text-[#F5F7FA]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={eventMeta.organizerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[12px] text-[#8DA2B5] transition-colors hover:text-[#F5F7FA]"
            >
              Trust
              <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
            </a>
            {registrationUrl ? (
              <a
                href={registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-riso-gold inline-flex h-8 items-center gap-1 rounded-full px-4 text-[13px]"
              >
                Register
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenNotify}
                className="btn-riso-gold inline-flex h-8 cursor-pointer items-center rounded-full px-4 text-[13px]"
              >
                Get Notified
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[#F5F7FA] lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.99 }}
              transition={{ duration: 0.16, ease: EASE }}
              className="liquid-glass mt-2 rounded-2xl p-3 lg:hidden"
            >
              <nav className="flex flex-col gap-0.5" aria-label="Mobile navigation">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex h-10 items-center rounded-xl px-3 text-sm font-medium text-[#E5ECF2] hover:bg-white/[0.07]"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-2 border-t border-white/10 pt-2">
                  {registrationUrl ? (
                    <a
                      href={registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="btn-riso-gold flex h-10 w-full items-center justify-center gap-1.5 rounded-xl text-sm"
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
                      className="btn-riso-gold flex h-10 w-full cursor-pointer items-center justify-center rounded-xl text-sm"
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
