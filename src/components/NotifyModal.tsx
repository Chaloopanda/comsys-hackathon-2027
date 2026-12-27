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
          // Ignore storage errors in restricted modes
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
        `Submission failed. Please write directly to ${eventMeta.contactEmail}.`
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
            className="absolute inset-0 bg-[#0c1f30]/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-[#0c1f30]/12 bg-white p-6 shadow-[0_16px_48px_rgba(12,31,48,0.18)] sm:p-8"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#5d6e7e] transition-colors duration-150 hover:bg-[#eef2f6] hover:text-[#0c1f30]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>

            {submitted ? (
              <div className="py-4 text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#eef2f6] text-[#15803d]">
                  <Check className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3
                  id="notify-modal-title"
                  className="mt-4 font-display text-2xl font-medium text-[#0c1f30]"
                >
                  Interest recorded
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#415262]">
                  {usedFallback
                    ? "Saved locally in preview mode. Add a Formspree or Web3Forms endpoint in src/config/hackathon.ts to collect live submissions."
                    : `Thank you. You will receive updates once dates, datasets, and registration open for ${eventMeta.name}.`}
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-6 h-11 w-full cursor-pointer rounded-lg bg-[#0c1f30] text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0b5b8a]"
                >
                  Close
                </button>
              </div>
            ) : (
              <div>
                <h3
                  id="notify-modal-title"
                  className="font-display text-2xl font-medium text-[#0c1f30]"
                >
                  Get launch alerts
                </h3>
                <p className="mt-1.5 text-sm text-[#415262]">
                  Receive notices when the Track 01 dataset, Track 02 theme, and
                  registration open.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="notify-name"
                      className="mb-1.5 block text-xs font-medium text-[#0c1f30]"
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
                      className="h-10 w-full rounded-lg border border-[#0c1f30]/15 bg-white px-3 text-sm text-[#0c1f30] placeholder-[#8293a3] focus:border-[#0b5b8a] focus:outline-none focus:ring-2 focus:ring-[#0b5b8a]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="notify-email"
                      className="mb-1.5 block text-xs font-medium text-[#0c1f30]"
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
                      className="h-10 w-full rounded-lg border border-[#0c1f30]/15 bg-white px-3 text-sm text-[#0c1f30] placeholder-[#8293a3] focus:border-[#0b5b8a] focus:outline-none focus:ring-2 focus:ring-[#0b5b8a]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="notify-institution"
                      className="mb-1.5 block text-xs font-medium text-[#0c1f30]"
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
                      className="h-10 w-full rounded-lg border border-[#0c1f30]/15 bg-white px-3 text-sm text-[#0c1f30] placeholder-[#8293a3] focus:border-[#0b5b8a] focus:outline-none focus:ring-2 focus:ring-[#0b5b8a]/20"
                    />
                  </div>

                  <div>
                    <span className="mb-1.5 block text-xs font-medium text-[#0c1f30]">
                      Role
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {(["Participant", "Mentor", "Sponsor"] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setRole(option)}
                          className={`h-9 cursor-pointer rounded-lg border text-xs font-medium transition-colors duration-150 ${
                            role === option
                              ? "border-[#0c1f30] bg-[#0c1f30] text-white"
                              : "border-[#0c1f30]/12 bg-white text-[#415262] hover:bg-[#f6f8fa]"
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
                      className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0c1f30] text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0b5b8a] disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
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
