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
            className="absolute inset-0 bg-[#010E18]/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="liquid-glass-riso relative z-10 w-full max-w-md rounded-3xl p-6 text-[#F1F7FC] sm:p-8"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#C3DAE8] hover:text-white"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>

            {submitted ? (
              <div className="py-4 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E0BE53] text-[#011523]">
                  <Check className="h-6 w-6" strokeWidth={2.5} />
                </div>
                <h3
                  id="notify-modal-title"
                  className="mt-4 font-display text-2xl font-bold"
                >
                  Interest Recorded
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C3DAE8]">
                  {usedFallback
                    ? "Saved locally in preview mode. Connect a Formspree or Web3Forms endpoint in src/config/hackathon.ts for live email collection."
                    : `Thank you. You will receive updates once dates, datasets, and registration open for ${eventMeta.name}.`}
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="btn-riso-gold mt-6 h-11 w-full cursor-pointer rounded-xl text-sm"
                >
                  Close
                </button>
              </div>
            ) : (
              <div>
                <p className="font-mono text-xs font-bold text-[#38BDF8]">
                  Launch Alerts
                </p>
                <h3
                  id="notify-modal-title"
                  className="mt-1 font-display text-2xl font-bold"
                >
                  Get Notified for 2027
                </h3>
                <p className="mt-1.5 text-sm text-[#B6CADB]">
                  Receive notices when the Track 01 dataset, Track 02 theme, and
                  registration open.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="notify-name"
                      className="mb-1.5 block font-mono text-xs text-[#C3DAE8]"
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
                      className="h-11 w-full rounded-xl border border-white/15 bg-[#011523]/70 px-3.5 text-sm text-[#F1F7FC] placeholder-[#6B879E] focus:border-[#E0BE53] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="notify-email"
                      className="mb-1.5 block font-mono text-xs text-[#C3DAE8]"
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
                      className="h-11 w-full rounded-xl border border-white/15 bg-[#011523]/70 px-3.5 text-sm text-[#F1F7FC] placeholder-[#6B879E] focus:border-[#E0BE53] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="notify-institution"
                      className="mb-1.5 block font-mono text-xs text-[#C3DAE8]"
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
                      className="h-11 w-full rounded-xl border border-white/15 bg-[#011523]/70 px-3.5 text-sm text-[#F1F7FC] placeholder-[#6B879E] focus:border-[#E0BE53] focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="mb-1.5 block font-mono text-xs text-[#C3DAE8]">
                      Role
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {(["Participant", "Mentor", "Sponsor"] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setRole(option)}
                          className={`h-9 cursor-pointer rounded-xl border text-xs font-bold transition-colors ${
                            role === option
                              ? "border-[#E0BE53] bg-[#E0BE53] text-[#011523]"
                              : "border-white/15 bg-[#011523]/60 text-[#B6CADB] hover:text-white"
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
                      className="rounded-xl border border-red-400/40 bg-red-500/15 px-3 py-2 text-xs text-red-200"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-riso-gold inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl text-sm disabled:opacity-70"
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
