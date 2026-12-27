"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Bell, ExternalLink, Mail, Menu, X } from "lucide-react";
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

export function Navbar({ onOpenNotify }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const registrationUrl = getPrimaryRegistrationUrl();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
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
      {/* Signature COMSYS Educational Trust Gold Top Bar */}
      <div className="bg-[#e0be53] text-[#011523]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] font-medium sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-0.5">
            <span className="font-semibold tracking-wide">
              &ldquo;{eventMeta.motto}&rdquo;
            </span>
            <span className="hidden text-[#011523]/70 sm:inline">•</span>
            <a
              href={`mailto:${eventMeta.contactEmail}`}
              className="hidden items-center gap-1 hover:underline sm:inline-flex"
            >
              <Mail className="h-3 w-3" />
              {eventMeta.contactEmail}
            </a>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-semibold">
            <a
              href={eventMeta.organizerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              comsystrust.org
              <ExternalLink className="h-3 w-3" />
            </a>
            <span className="text-[#011523]/40">|</span>
            <a
              href={eventMeta.conferenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              comsysconf.org
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main White Academic Navbar */}
      <div
        className={`border-b bg-white transition-shadow duration-200 ${
          scrolled ? "border-slate-200 shadow-md" : "border-slate-200/80"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[70px] sm:px-6 lg:px-8">
          <a
            href="#top"
            className="rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#026191]"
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
                className="rounded-md px-3 py-2 text-[13.5px] font-semibold text-[#1e293b] transition-colors hover:bg-[#f2f8f9] hover:text-[#026191] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#026191]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            {registrationUrl ? (
              <a
                href={registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#026191] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#011523]"
              >
                Register Now
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenNotify}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#011523] px-4 py-2 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#026191] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#026191]"
              >
                <Bell className="h-3.5 w-3.5 text-[#e0be53]" />
                Get Notified
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-slate-200 text-[#011523] hover:bg-slate-50 lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
            >
              <nav
                className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6"
                aria-label="Mobile navigation"
              >
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-3 py-2.5 text-sm font-semibold text-[#1e293b] hover:bg-[#f2f8f9] hover:text-[#026191]"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-2 border-t border-slate-100 pt-3">
                  {registrationUrl ? (
                    <a
                      href={registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="flex w-full items-center justify-center gap-2 rounded-md bg-[#026191] px-4 py-2.5 text-sm font-semibold text-white"
                    >
                      Register Now
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onOpenNotify();
                      }}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#011523] px-4 py-2.5 text-sm font-semibold text-white"
                    >
                      <Bell className="h-4 w-4 text-[#e0be53]" />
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
