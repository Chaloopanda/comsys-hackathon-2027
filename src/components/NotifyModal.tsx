"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, CheckCircle2, Loader2, X } from "lucide-react";
import { eventMeta } from "@/config/hackathon";

interface NotifyModalProps {
  open: boolean;
  onClose: () => void;
}

type RoleOption = "Participant" | "Mentor" | "Sponsor";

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
    }, 220);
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
        await new Promise((resolve) => window.setTimeout(resolve, 400));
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
          // Ignore private-mode storage errors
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
        `Submission failed. Please email us directly at ${eventMeta.contactEmail}.`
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
            onClick={resetAndClose}
            className="absolute inset-0 bg-[#011523]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b-2 border-[#e0be53] bg-[#011523] px-6 py-4 text-white">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em]">
                <Bell className="h-4 w-4 text-[#e0be53]" />
                COMSYS 2027 Alerts
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close modal"
                className="cursor-pointer rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="py-4 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3
                    id="notify-modal-title"
                    className="mt-4 font-display text-xl font-bold text-[#011523]"
                  >
                    Interest Recorded
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {usedFallback
                      ? "Saved locally in preview mode. Connect a Formspree/Web3Forms endpoint in src/config/hackathon.ts to collect live email registrations."
                      : `Thank you! You'll be notified once official dates, datasets, and registration open for ${eventMeta.name}.`}
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-6 w-full cursor-pointer rounded-md bg-[#011523] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#026191]"
                  >
                    Return to Page
                  </button>
                </div>
              ) : (
                <div>
                  <h3
                    id="notify-modal-title"
                    className="font-display text-xl font-bold text-[#011523]"
                  >
                    Get Notified for Launch
                  </h3>
                  <p className="mt-1 text-sm text-[#475569]">
                    Receive updates on Track 01 dataset release, Track 02 announcement, and
                    official registration.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                    <div>
                      <label
                        htmlFor="notify-name"
                        className="mb-1 block text-xs font-semibold text-[#011523]"
                      >
                        Full Name
                      </label>
                      <input
                        id="notify-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#011523] placeholder-slate-400 focus:border-[#026191] focus:outline-none focus:ring-1 focus:ring-[#026191]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="notify-email"
                        className="mb-1 block text-xs font-semibold text-[#011523]"
                      >
                        Email Address
                      </label>
                      <input
                        id="notify-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@institution.edu"
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#011523] placeholder-slate-400 focus:border-[#026191] focus:outline-none focus:ring-1 focus:ring-[#026191]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="notify-institution"
                        className="mb-1 block text-xs font-semibold text-[#011523]"
                      >
                        Institution / Organization
                      </label>
                      <input
                        id="notify-institution"
                        type="text"
                        required
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        placeholder="University or Organization"
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#011523] placeholder-slate-400 focus:border-[#026191] focus:outline-none focus:ring-1 focus:ring-[#026191]"
                      />
                    </div>

                    <div>
                      <span className="mb-1.5 block text-xs font-semibold text-[#011523]">
                        Role
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {(["Participant", "Mentor", "Sponsor"] as const).map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setRole(option)}
                            className={`cursor-pointer rounded-md border py-2 text-xs font-semibold transition-colors ${
                              role === option
                                ? "border-[#011523] bg-[#011523] text-[#e0be53]"
                                : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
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
                        className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#026191] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#011523] disabled:opacity-70"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        "Subscribe for Launch Alerts"
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
