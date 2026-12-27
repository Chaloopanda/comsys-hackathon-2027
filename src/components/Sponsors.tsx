import React from "react";
import { ArrowUpRight } from "lucide-react";
import {
  eventMeta,
  featureFlags,
  sponsorOpportunities,
  sponsors,
} from "@/config/hackathon";

export function Sponsors() {
  const showSponsors = featureFlags.sponsorsRevealed && sponsors.length > 0;

  return (
    <section
      id="sponsors"
      className="border-t border-[#292929] bg-[#090909] py-20 sm:py-24 lg:py-28"
    >
      <div className="editorial-shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.0] font-semibold tracking-[-0.035em] text-[#F5F3EE]">
              Become a Partner
            </h2>
            <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.6] text-[#A6A6A6]">
              Support compute resources, benchmark datasets, student prizes, or
              institutional outreach for the 2027 edition.
            </p>

            <a
              href={`mailto:${eventMeta.sponsorEmail}?subject=COMSYS%20Hackathon%202027%20Partnership`}
              className="group mt-8 inline-flex h-12 items-center gap-3 rounded-[3px] bg-[#E8BD54] px-6 text-[15px] font-semibold text-[#090909] transition-colors duration-150 hover:bg-[#F2CB6B]"
            >
              Email the organizing trust
              <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="lg:col-span-6">
            {showSponsors ? (
              <ul className="divide-y divide-[#292929] border-t border-b border-[#292929]">
                {sponsors.map((sponsor) => (
                  <li
                    key={sponsor.name}
                    className="flex items-baseline justify-between gap-4 py-6"
                  >
                    <div>
                      <a
                        href={sponsor.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-display text-[22px] font-medium text-[#F5F3EE] hover:text-[#E8BD54]"
                      >
                        {sponsor.name}
                      </a>
                      <p className="mt-1 text-[14px] text-[#898989]">
                        {sponsor.tagline}
                      </p>
                    </div>
                    <span className="font-mono text-[12px] text-[#C6A55B]">
                      {sponsor.tier}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="divide-y divide-[#292929] border-t border-b border-[#292929]">
                {sponsorOpportunities.map((item) => (
                  <li key={item.title} className="py-6">
                    <h3 className="font-display text-[20px] font-medium tracking-[-0.015em] text-[#F5F3EE]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-[46ch] text-[15px] leading-[1.55] text-[#A6A6A6]">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
