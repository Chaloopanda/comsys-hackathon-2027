"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Loader2, X } from "lucide-react";
import { eventMeta } from "@/config/hackathon";

interface NotifyModalProps {
  open: boolean;
  onClose: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function NotifyModal({ open, onClose }: NotifyModalProps) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const submittingRef = useRef(false);

  const hasEndpoint = Boolean(eventMeta.notifyEndpoint);

  useEffect(() => {
    if (!open) return;

    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.setTimeout(() => {
      if (hasEndpoint) {
        inputRef.current?.focus();
      } else {
        const firstFocusable = dialogRef.current?.querySelector<HTMLElement>(
          "a[href], button:not([disabled])"
        );
        firstFocusable?.focus();
      }
    }, 50);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocusedRef.current?.focus?.();
    };
  }, [open, onClose, hasEndpoint]);

  const resetAndClose = () => {
    onClose();
    window.setTimeout(() => {
      setSubmitted(false);
      setError(null);
    }, 220);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current) return;

    setError(null);
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    if (!eventMeta.notifyEndpoint) {
      setError(
        `Online signups are not connected yet. Email ${eventMeta.contactEmail} directly to request launch updates.`
      );
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);

    try {
      const res = await fetch(eventMeta.notifyEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: trimmedEmail,
          event: eventMeta.name,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      setSubmitted(true);
      setEmail("");
    } catch {
      setError(
        `Could not record your email. Check your connection and retry, or write directly to ${eventMeta.contactEmail}.`
      );
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${eventMeta.contactEmail}?subject=${encodeURIComponent(
    "COMSYS Hackathon 2027 — Launch Notification Request"
  )}${
    email.trim()
      ? `&body=${encodeURIComponent(`Please notify ${email.trim()} when COMSYS Hackathon 2027 dates and registration open.`)}`
      : ""
  }`;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="notify-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-black/80"
          />

          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="relative z-10 w-full max-w-[440px] border border-[#292929] bg-[#111111] p-6 text-[#F5F3EE] sm:p-8"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close dialog"
              className="absolute top-4 right-4 grid h-11 w-11 cursor-pointer place-items-center text-[#A6A6A6] transition-colors hover:text-[#F5F3EE]"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>

            {submitted ? (
              <div className="py-2">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-[#E8BD54] text-[#090909]">
                  <Check className="h-5 w-5" strokeWidth={2.4} />
                </div>
                <h3
                  id="notify-modal-title"
                  className="mt-5 font-display text-[26px] font-semibold tracking-[-0.025em]"
                >
                  You are on the list
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[#A6A6A6]">
                  We will send launch notices when dates, the Track 01 dataset,
                  Track 02, and registration open for {eventMeta.name}.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-6 h-11 w-full cursor-pointer rounded-[3px] bg-[#E8BD54] text-[14px] font-semibold text-[#090909] transition-colors hover:bg-[#F2CB6B]"
                >
                  Close
                </button>
              </div>
            ) : (
              <div>
                <p className="font-mono text-[12px] tracking-[0.04em] text-[#C6A55B]">
                  2027 edition updates
                </p>
                <h3
                  id="notify-modal-title"
                  className="mt-2 pr-8 font-display text-[26px] leading-[1.15] font-semibold tracking-[-0.025em]"
                >
                  Get notified
                </h3>

                {hasEndpoint ? (
                  <>
                    <p className="mt-2.5 text-[15px] leading-[1.6] text-[#A6A6A6]">
                      Leave your email to hear when official dates, Track 01
                      datasets, and Track 02 open.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                      <div>
                        <label
                          htmlFor="notify-email"
                          className="mb-2 block text-[13px] font-medium text-[#F5F3EE]"
                        >
                          Email address
                        </label>
                        <input
                          ref={inputRef}
                          id="notify-email"
                          type="email"
                          autoComplete="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@institution.edu"
                          className="h-12 w-full rounded-[3px] border border-[#292929] bg-[#090909] px-3.5 text-[15px] text-[#F5F3EE] placeholder-[#6B6B68] transition-colors focus:border-[#E8BD54] focus:outline-none"
                        />
                      </div>

                      {error && (
                        <p
                          role="alert"
                          className="border-l-2 border-[#E06C65] pl-3 text-[13px] leading-relaxed text-[#F2ABA6]"
                        >
                          {error}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[3px] bg-[#E8BD54] text-[15px] font-semibold text-[#090909] transition-colors hover:bg-[#F2CB6B] disabled:opacity-70"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Submitting
                          </>
                        ) : error ? (
                          "Retry"
                        ) : (
                          "Notify me"
                        )}
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="mt-3 space-y-5">
                    <p className="text-[15px] leading-[1.6] text-[#A6A6A6]">
                      Automated signup is not enabled yet on this preview. No
                      addresses are stored here. Write directly to the trust to
                      request an announcement when registration opens.
                    </p>

                    <a
                      href={mailtoHref}
                      className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-[3px] bg-[#E8BD54] text-[15px] font-semibold text-[#090909] transition-colors hover:bg-[#F2CB6B]"
                    >
                      Email COMSYS Trust
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    <p className="font-mono text-[12px] text-[#898989] break-all">
                      {eventMeta.contactEmail}
                    </p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
