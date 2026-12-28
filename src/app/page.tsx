"use client";

import React, { useState, useRef } from "react";
import EnvelopeIntro from "./components/EnvelopeIntro";
import MusicPlayer from "./components/MusicPlayer";
import HeroInvitation from "./components/HeroInvitation";
import ScratchReveal from "./components/ScratchReveal";
import WeddingFestivities from "./components/WeddingFestivities";
import WhereWeCelebrate from "./components/WhereWeCelebrate";
import FloralPetals from "./components/FloralPetals";

export default function WeddingCardPage() {
  const [isOpened, setIsOpened] = useState(false);
  const mainContentRef = useRef<HTMLDivElement>(null);

  const handleEnvelopeOpen = () => {
    setIsOpened(true);
    setTimeout(() => {
      mainContentRef.current?.focus();
    }, 200);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5ED] flex flex-col items-center justify-start overflow-x-hidden selection:bg-[#E8DCC8]">
      {/* 1. Sealed Velvet Envelope Intro Screen with Custom A & N Wax Seal */}
      <EnvelopeIntro onOpen={handleEnvelopeOpen} />

      {/* 2. Background Instrumental Wedding Music Player */}
      <MusicPlayer src="/audio/instrumental_song.mp3" startTime={37} />

      {/* 3. Ambient Floating Floral Petals */}
      <FloralPetals />

      {/* 4. Main Wedding Invitation Canvas */}
      <main
        ref={mainContentRef}
        tabIndex={-1}
        className={`relative z-10 w-full min-h-screen bg-[#FAF5ED] transition-opacity duration-1000 flex flex-col items-center focus:outline-none ${
          isOpened ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Section 1: Formal Hero Invitation */}
        <section
          id="hero-invitation"
          aria-label="Formal Wedding Invitation"
          className="relative z-20 w-full flex flex-col items-center p-0 m-0 bg-[#FAF5ED]"
        >
          <HeroInvitation />
        </section>

        {/* Section 2: Save The Date Golden Scratch Card + Live Countdown */}
        <section
          id="scratch-countdown"
          aria-label="Reveal Wedding Date and Countdown"
          className="relative z-20 w-full py-10 px-4 sm:px-6 bg-[#FAF5ED] flex flex-col items-center text-center border-t border-[#D4AF37]/35"
        >
          <div className="w-full max-w-lg flex flex-col items-center">
            <h2 className="font-alex text-5xl sm:text-6xl text-[#3D1E2F] leading-tight mb-3">
              Save The Date
            </h2>
            <div className="w-full flex justify-center">
              <ScratchReveal />
            </div>
          </div>
        </section>

        {/* Section 3: Wedding Festivities (4 Events Across 3 Days) */}
        <section
          id="wedding-festivities"
          aria-label="Wedding Festivities"
          className="relative z-20 w-full py-12 px-3 sm:px-5 bg-[#FAF5ED] flex flex-col items-center overflow-hidden border-t border-[#D4AF37]/35"
        >
          <div className="relative z-10 w-full max-w-[560px] flex flex-col items-center">
            <WeddingFestivities />
          </div>
        </section>

        {/* Section 4: Where We Celebrate & Warm Regards */}
        <div className="w-full max-w-[560px] bg-[#FAF5ED]">
          <WhereWeCelebrate />
        </div>
      </main>
    </div>
  );
}
