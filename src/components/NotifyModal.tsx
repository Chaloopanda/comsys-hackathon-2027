"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, X } from "lucide-react";
import { eventMeta } from "@/config/hackathon";

interface NotifyModalProps {
  open: boolean;
  onClose: () => void;
}

type RoleOption = "Participant" | "Mentor" | "Sponsor";

const EASE = [0.22, 1, 0.36, 1] as const;

export function NotifyModal({ open, onClose }: NotifyModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [institution, setInstitution] = useState("");
  const [role, setRole] = useState<RoleOption>("Participant");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [usedFallback, setUsedFallback] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const resetAndClose = () => {
    onClose();
    window.setTimeout(() => {
      setSubmitted(false);
      setError(null);
      setUsedFallback(false);
    }, 200);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedInst = institution.trim();

    if (!trimmedName || !trimmedEmail || !trimmedInst) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);

    try {
      if (eventMeta.notifyEndpoint) {
        const res = await fetch(eventMeta.notifyEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            institution: trimmedInst,
            role,
            event: eventMeta.name,
            submittedAt: new Date().toISOString(),
          }),
        });
        if (!res.ok) throw new Error("Endpoint error");
        setUsedFallback(false);
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 350));
        try {
          localStorage.setItem(
            "comsys-2027-notify-interest",
            JSON.stringify({
              name: trimmedName,
              email: trimmedEmail,
              institution: trimmedInst,
              role,
              savedAt: new Date().toISOString(),
            })
          );
        } catch {
          // Ignore storage errors
        }
        setUsedFallback(true);
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setInstitution("");
      setRole("Participant");
    } catch {
      setError(
        `Submission failed. Please email directly at ${eventMeta.contactEmail}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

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
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-white/15 bg-[#111115] p-6 text-[#FAFAFA] shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/10 text-[#A1A1AA] hover:border-white/30 hover:text-white"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>

            {submitted ? (
              <div className="py-4 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E0BE53] text-[#09090B]">
                  <Check className="h-6 w-6" strokeWidth={2.5} />
                </div>
                <h3
                  id="notify-modal-title"
                  className="mt-4 font-display text-2xl font-bold"
                >
                  Interest Recorded
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {usedFallback
                    ? "Saved locally in preview mode. Connect a Formspree or Web3Forms endpoint in src/config/hackathon.ts for live email collection."
                    : `Thank you. You will receive updates once dates, datasets, and registration open for ${eventMeta.name}.`}
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-6 h-11 w-full cursor-pointer rounded-md bg-[#E0BE53] text-sm font-bold text-[#09090B] hover:bg-[#ECD073]"
                >
                  Close
                </button>
              </div>
            ) : (
              <div>
                <p className="font-mono text-xs font-semibold text-[#E0BE53]">
                  Launch Alerts
                </p>
                <h3
                  id="notify-modal-title"
                  className="mt-1 font-display text-2xl font-black tracking-[-0.02em]"
                >
                  Get Notified for 2027
                </h3>
                <p className="mt-1.5 text-sm text-[#A1A1AA]">
                  Receive notices when the Track 01 dataset, Track 02 theme, and
                  registration open.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="notify-name"
                      className="mb-1.5 block font-mono text-xs text-[#C4C4CC]"
                    >
                      Full name
                    </label>
                    <input
                      id="notify-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="h-10 w-full rounded-md border border-white/15 bg-[#09090B] px-3 text-sm text-[#FAFAFA] placeholder-[#52525B] focus:border-[#E0BE53] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="notify-email"
                      className="mb-1.5 block font-mono text-xs text-[#C4C4CC]"
                    >
                      Email address
                    </label>
                    <input
                      id="notify-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@institution.edu"
                      className="h-10 w-full rounded-md border border-white/15 bg-[#09090B] px-3 text-sm text-[#FAFAFA] placeholder-[#52525B] focus:border-[#E0BE53] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="notify-institution"
                      className="mb-1.5 block font-mono text-xs text-[#C4C4CC]"
                    >
                      Institution
                    </label>
                    <input
                      id="notify-institution"
                      type="text"
                      required
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      placeholder="University or organization"
                      className="h-10 w-full rounded-md border border-white/15 bg-[#09090B] px-3 text-sm text-[#FAFAFA] placeholder-[#52525B] focus:border-[#E0BE53] focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="mb-1.5 block font-mono text-xs text-[#C4C4CC]">
                      Role
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {(["Participant", "Mentor", "Sponsor"] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setRole(option)}
                          className={`h-9 cursor-pointer rounded-md border text-xs font-semibold transition-colors ${
                            role === option
                              ? "border-[#E0BE53] bg-[#E0BE53] text-[#09090B]"
                              : "border-white/15 bg-[#09090B] text-[#A1A1AA] hover:text-white"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#E0BE53] text-sm font-bold text-[#09090B] transition-colors hover:bg-[#ECD073] disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting
                      </>
                    ) : (
                      "Subscribe"
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
