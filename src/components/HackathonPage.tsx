"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Challenges } from "./Challenges";
import { Eligibility } from "./Eligibility";
import { Timeline } from "./Timeline";
import { Guidelines } from "./Guidelines";
import { Prizes } from "./Prizes";
import { Legacy } from "./Legacy";
import { About } from "./About";
import { Sponsors } from "./Sponsors";
import { Team } from "./Team";
import { FAQ } from "./FAQ";
import { Footer } from "./Footer";
import { NotifyModal } from "./NotifyModal";

export function HackathonPage() {
  const [notifyOpen, setNotifyOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#090909] text-[#F5F3EE]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:rounded-[3px] focus:bg-[#E8BD54] focus:px-4 focus:py-2 focus:text-[14px] focus:font-semibold focus:text-[#090909]"
        >
          Skip to content
        </a>

        <Navbar onOpenNotify={() => setNotifyOpen(true)} />

        <main id="main-content">
          <Hero onOpenNotify={() => setNotifyOpen(true)} />
          <Challenges />
          <Eligibility />
          <Timeline />
          <Guidelines />
          <Prizes />
          <Legacy />
          <About />
          <Sponsors />
          <Team />
          <FAQ />
        </main>

        <Footer onOpenNotify={() => setNotifyOpen(true)} />

        <NotifyModal open={notifyOpen} onClose={() => setNotifyOpen(false)} />
      </div>
    </MotionConfig>
  );
}
