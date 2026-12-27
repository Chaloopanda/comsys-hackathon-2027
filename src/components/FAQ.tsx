"use client";

import React, { useState } from "react";
import { faqs } from "@/config/hackathon";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="border-t border-[#292929] bg-[#090909] py-20 sm:py-24 lg:py-28"
    >
      <div className="editorial-shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-[#F5F3EE]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#292929] border-t border-b border-[#292929] lg:col-span-8">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const triggerId = `faq-trigger-${idx}`;

              return (
                <div key={item.question}>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(idx)}
                    className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors duration-150 hover:text-[#E8BD54]"
                  >
                    <span className="font-display text-[19px] leading-[1.35] font-medium tracking-[-0.015em] text-[#F5F3EE] sm:text-[21px]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid h-8 w-8 shrink-0 place-items-center font-mono text-[20px] leading-none text-[#E8BD54]"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    data-open={isOpen}
                    className="accordion-panel"
                  >
                    <div className="accordion-inner">
                      <p className="max-w-[62ch] pb-6 text-[15px] leading-[1.65] text-[#A6A6A6]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
