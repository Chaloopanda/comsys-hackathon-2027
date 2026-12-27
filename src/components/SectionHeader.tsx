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
        className={`inline-flex items-center gap-2.5 rounded-full border-2 border-dotted border-[#FFCC00]/65 bg-[#011523]/75 px-3.5 py-1 text-xs font-semibold text-[#FFCC00] backdrop-blur-md ${
          isCenter ? "mx-auto" : ""
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-[#FFCC00]" aria-hidden="true" />
        {index && <span className="tabular-nums text-[#38BDF8]">LVL {index}</span>}
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-4 text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#FAFAFA] sm:text-5xl">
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
