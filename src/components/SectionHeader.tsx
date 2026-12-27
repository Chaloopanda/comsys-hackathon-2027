"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  index?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function SectionHeader({
  eyebrow,
  index,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`${isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <div
        className={`flex items-center gap-3 font-mono text-xs text-[#E0BE53] ${
          isCenter ? "justify-center" : ""
        }`}
      >
        {index && (
          <span className="rounded bg-[#E0BE53]/15 px-2 py-0.5 font-semibold tabular-nums text-[#E0BE53]">
            {index}
          </span>
        )}
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-4 font-display text-3xl font-black leading-[1.04] tracking-[-0.03em] text-[#FAFAFA] sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
