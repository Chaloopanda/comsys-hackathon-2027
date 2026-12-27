"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { getPrimaryRegistrationUrl } from "@/config/hackathon";
import { Logo } from "./Logo";

interface NavbarProps {
  onOpenNotify: () => void;
}

const NAV_ITEMS = [
  { id: "tracks", label: "Challenges", href: "#tracks" },
  { id: "timeline", label: "Timeline", href: "#timeline" },
  { id: "guidelines", label: "Guidelines", href: "#guidelines" },
  { id: "legacy", label: "Past Editions", href: "#legacy" },
  { id: "faq", label: "FAQ", href: "#faq" },
];

export function Navbar({ onOpenNotify }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const firstDrawerLinkRef = useRef<HTMLAnchorElement | null>(null);

  const registrationUrl = getPrimaryRegistrationUrl();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4, 0.7] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => firstDrawerLinkRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <header
      className={`sticky top-0 z-50 h-[60px] w-full transition-[background-color,border-color] duration-200 md:h-[64px] ${
        scrolled
          ? "border-b border-[#292929] bg-[#090909]/96"
          : "border-b border-transparent bg-[#090909]"
      }`}
    >
      <div className="editorial-shell flex h-full items-center justify-between gap-6">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center rounded-sm focus-visible:outline-offset-4"
          aria-label="COMSYS Hackathon 2027 home"
        >
          <Logo />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              data-active={activeId === item.id}
              className="nav-link text-[14px] font-medium"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {registrationUrl ? (
            <a
              href={registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden h-9 items-center gap-1.5 rounded-[3px] bg-[#E8BD54] px-4 text-[13px] font-semibold text-[#090909] transition-colors duration-150 hover:bg-[#F2CB6B] sm:inline-flex"
            >
              Register now
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenNotify}
              className="group hidden h-9 cursor-pointer items-center gap-1.5 rounded-[3px] bg-[#E8BD54] px-4 text-[13px] font-semibold text-[#090909] transition-colors duration-150 hover:bg-[#F2CB6B] sm:inline-flex"
            >
              Notify me
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          )}

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[3px] border border-[#292929] text-[#F5F3EE] transition-colors hover:border-[#E8BD54] hover:text-[#E8BD54] lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Accessible mobile menu */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[70] flex flex-col bg-[#090909] lg:hidden"
        >
          <div className="editorial-shell flex h-[60px] shrink-0 items-center justify-between border-b border-[#292929]">
            <Logo />
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[3px] border border-[#292929] text-[#F5F3EE] transition-colors hover:border-[#E8BD54] hover:text-[#E8BD54]"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="editorial-shell flex flex-1 flex-col justify-between py-8"
          >
            <ul className="divide-y divide-[#292929] border-t border-b border-[#292929]">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.id}>
                  <a
                    ref={idx === 0 ? firstDrawerLinkRef : undefined}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[56px] items-center justify-between font-display text-[26px] font-medium tracking-[-0.02em] text-[#F5F3EE] transition-colors hover:text-[#E8BD54]"
                  >
                    {item.label}
                    <span className="font-mono text-[12px] text-[#898989]">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="space-y-4 pt-6">
              {registrationUrl ? (
                <a
                  href={registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[3px] bg-[#E8BD54] text-[15px] font-semibold text-[#090909]"
                >
                  Register now
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenNotify();
                  }}
                  className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[3px] bg-[#E8BD54] text-[15px] font-semibold text-[#090909]"
                >
                  Notify me
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              )}

              <p className="text-[13px] text-[#898989]">
                COMSYS Educational Trust · Kolkata
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
