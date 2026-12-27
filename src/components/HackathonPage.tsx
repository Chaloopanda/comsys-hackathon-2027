"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { About } from "./About";
import { Tracks } from "./Tracks";
import { Legacy } from "./Legacy";
import { Timeline } from "./Timeline";
import { Prizes } from "./Prizes";
import { Guidelines } from "./Guidelines";
import { Sponsors } from "./Sponsors";
import { Team } from "./Team";
import { FAQ } from "./FAQ";
import { Footer } from "./Footer";
import { NotifyModal } from "./NotifyModal";

export function HackathonPage() {
  const [notifyOpen, setNotifyOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#f6f8fa] text-[#0f1d2a]">
        <Navbar onOpenNotify={() => setNotifyOpen(true)} />

        <main>
          <Hero onOpenNotify={() => setNotifyOpen(true)} />
          <About />
          <Tracks />
          <Legacy />
          <Timeline />
          <Prizes />
          <Guidelines />
          <Sponsors />
          <Team />
          <FAQ />
        </main>

        <Footer />

        <NotifyModal open={notifyOpen} onClose={() => setNotifyOpen(false)} />
      </div>
    </MotionConfig>
  );
}
