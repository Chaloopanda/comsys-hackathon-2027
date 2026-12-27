"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { timeline, timelineStatusNote } from "@/config/hackathon";

export function Timeline() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="timeline"
      className="border-t border-[#292929] bg-[#090909] py-20 sm:py-24 lg:py-28"
    >
      <div className="editorial-shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4 lg:self-start lg:sticky lg:top-24">
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.0] font-semibold tracking-[-0.035em] text-[#F5F3EE]">
              Timeline
            </h2>
            <p className="mt-5 max-w-[34ch] text-[15px] leading-[1.6] text-[#A6A6A6]">
              {timelineStatusNote}
            </p>
          </div>

          <div ref={containerRef} className="relative lg:col-span-8">
            {/* Static base rail */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[11px] w-[1px] bg-[#292929]"
            />
            {/* Subtle scroll-linked gold progress line */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY, transformOrigin: "top center" }}
              className="absolute top-2 bottom-2 left-[11px] w-[1px] bg-[#E8BD54]"
            />

            <ol className="space-y-0 divide-y divide-[#292929]">
              {timeline.map((stage) => (
                <li
                  key={stage.phase}
                  className="relative grid grid-cols-1 gap-3 py-8 first:pt-0 last:pb-0 pl-10 sm:grid-cols-12 sm:gap-6"
                >
                  {/* Restrained hollow marker — does NOT imply an active stage */}
                  <span
                    aria-hidden="true"
                    className="absolute top-[10px] left-[7px] h-[9px] w-[9px] rounded-full border border-[#C6A55B] bg-[#090909]"
                  />

                  <div className="sm:col-span-3">
                    <span className="font-mono text-[12px] tracking-[0.04em] text-[#C6A55B] tabular-nums">
                      Stage {stage.phase}
                    </span>
                  </div>

                  <div className="sm:col-span-9">
                    <h3 className="font-display text-[22px] font-medium tracking-[-0.02em] text-[#F5F3EE] sm:text-[26px]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 max-w-[54ch] text-[15px] leading-[1.6] text-[#A6A6A6]">
                      {stage.description}
                    </p>
                    <p className="mt-3 font-mono text-[12px] text-[#898989]">
                      Deliverable: {stage.deliverable}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
