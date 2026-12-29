"use client";

import React from "react";
import Image from "next/image";
import { COUPLE_DATA } from "../weddingData";

export default function HeroInvitation({ guest = false }: { guest?: boolean }) {
  return (
    <div className="relative w-full max-w-[560px] aspect-[9/16] flex flex-col justify-between items-center text-center select-none bg-[#FAF4EC] overflow-hidden shadow-2xl">
      {/* Uncropped 9:16 Royal Palace Garden Background */}
      <Image
        src="/cards/avani/hero_bg.jpg"
        alt="Royal Palace Floral Garden"
        fill
        priority
        sizes="(max-width: 600px) 100vw, 560px"
        className="object-cover object-center"
      />

      {/* Top Content: Ganesha, Shloka, Invitation Line, Couple Names & Parents */}
      <div className="relative z-10 w-full flex flex-col items-center pt-[12%] sm:pt-[13%] px-5 sm:px-7">
        {/* Lord Ganesha Icon */}
        <div className="relative w-12 h-12 sm:w-16 sm:h-16 md:w-18 md:h-18 mb-0.5">
          <Image
            src="/cards/avani/ganesha_transparent.png"
            alt="Lord Ganesha"
            fill
            priority
            className="object-contain contrast-125 drop-shadow-sm"
          />
        </div>

        {/* Sacred Shloka */}
        <p className="font-serif font-bold text-sm sm:text-base md:text-lg text-[#8E1F4A] tracking-wider my-0.5">
          {COUPLE_DATA.shloka}
        </p>

        {/* Formal Invitation Text */}
        <p className="font-serif italic text-[13px] sm:text-[15px] text-[#4A3831] max-w-[84%] mx-auto leading-snug mt-1 mb-2 px-1">
          {COUPLE_DATA.inviteLine}
        </p>

        {/* Couple Names in Calligraphic Script */}
        <div className="w-full space-y-0.5">
          <h1 className="font-alex text-5xl sm:text-6xl md:text-7xl leading-[1.02] text-[#8E1F4A]">
            {COUPLE_DATA.bride}
          </h1>
          <p className="font-cinzel text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.18em] text-[#6E4255] font-semibold leading-snug px-2">
            Daughter of {COUPLE_DATA.brideParents.line}
          </p>

          <div className="flex items-center justify-center gap-2.5 py-1 sm:py-1.5">
            <span className="w-7 sm:w-11 h-[1px] bg-gradient-to-r from-transparent to-[#8E1F4A]/45" />
            <span className="font-alex text-2xl sm:text-3xl text-[#8E1F4A]">
              with
            </span>
            <span className="w-7 sm:w-11 h-[1px] bg-gradient-to-l from-transparent to-[#8E1F4A]/45" />
          </div>

          <h2 className="font-alex text-5xl sm:text-6xl md:text-7xl leading-[1.02] text-[#8E1F4A]">
            {COUPLE_DATA.groom}
          </h2>
          <p className="font-cinzel text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.18em] text-[#6E4255] font-semibold leading-snug px-2">
            Son of {COUPLE_DATA.groomParents.line}
          </p>
        </div>

        {/* Celebration Dates Pill */}
        <div className="mt-3 sm:mt-4 inline-flex items-center gap-2 px-4 py-1 border-y border-[#B78D5B]/55">
          <span className="font-cinzel text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[#7A4515]">
            {guest ? COUPLE_DATA.weddingDateDisplay : COUPLE_DATA.celebrationDates} · Ahmedabad
          </span>
        </div>
      </div>

      {/* Bottom Spacer keeping the marble stairs unobstructed */}
      <div className="relative z-10 w-full h-[24%] pointer-events-none" />
    </div>
  );
}
