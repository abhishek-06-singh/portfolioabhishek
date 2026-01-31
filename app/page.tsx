"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { About } from "@/components/About";
import { MarqueeDemo } from "@/components/MarqueeDemo";
import { ProjectTabs } from "@/components/ProjectTabs";
import { RetroGridDemo } from "@/components/RetroGridDemo";
import TestHead from "@/components/TestHead";
import { TypewriterEffectSmoothDemo } from "@/components/TypewriterEffectSmoothDemo";
import { LampDemo } from "@/components/ui/lamp";
import { SpotlightPreview } from "@/components/ui/SpotlightPreview";
import { GlobeDemo } from "@/components/GlobeDemo";

const ClientAudioPlayer = dynamic(
  () => import("../components/audioPlayer/ClientAudioPlayer"),
  { ssr: false }
);

export default function Home() {
  const [showGlobe, setShowGlobe] = useState(true);

  const handleHideGlobe = () => {
    setShowGlobe(false);
  };

  return (
    <main className="h-auto bg-black/[0.96] ">
      {showGlobe && <GlobeDemo hideGlobe={handleHideGlobe} />}

      {!showGlobe && (
        <>
          <img
            src="/cat.gif"
            alt="Entertaining Cat"
            className="fixed bottom-4 right-4 w-44 h-44 z-50 pointer-events-none"
          />

          <ClientAudioPlayer playAudio={!showGlobe} />
          <SpotlightPreview />
          <About />
          <div className="flex flex-col justify-start px-7 bg-black/[0.96]">
            <ProjectTabs />
          </div>
          <TestHead
            className="pt-20 mt-20 bg-black/[0.96]"
            text="I've had the privilege of working with many incredible individuals. Here's what they have to say about our collaboration."
          />
          <MarqueeDemo />
          <LampDemo />
          <TypewriterEffectSmoothDemo />
        </>
      )}
    </main>
  );
}
