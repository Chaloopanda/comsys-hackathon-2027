"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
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
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <div
        className={`mb-2.5 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#026191] ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span className="h-[2px] w-6 bg-[#e0be53]" aria-hidden="true" />
        {eyebrow}
        {isCenter && (
          <span className="h-[2px] w-6 bg-[#e0be53]" aria-hidden="true" />
        )}
      </div>
      <h2 className="font-display text-2xl font-bold tracking-tight text-[#011523] sm:text-3xl lg:text-[2.2rem] lg:leading-[1.2]">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-[15px] leading-relaxed text-[#475569] sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
