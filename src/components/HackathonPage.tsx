"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Tracks } from "./Tracks";
import { About } from "./About";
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
      <div className="relative min-h-screen bg-[#09090B] text-[#FAFAFA]">
        <Navbar onOpenNotify={() => setNotifyOpen(true)} />

        <main>
          <Hero onOpenNotify={() => setNotifyOpen(true)} />
          <Tracks />
          <About />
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
