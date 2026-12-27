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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`${isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 rounded-full border border-[#38BDF8]/30 bg-[#042238]/65 px-3 py-1 font-mono text-xs text-[#E0BE53] backdrop-blur-md ${
          isCenter ? "mx-auto" : ""
        }`}
        style={{ boxShadow: "3px 3px 0 rgba(0, 136, 204, 0.42)" }}
      >
        {index && (
          <span className="font-bold tabular-nums text-[#38BDF8]">{index}</span>
        )}
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-4 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[#F1F7FC] sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B6CADB] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
