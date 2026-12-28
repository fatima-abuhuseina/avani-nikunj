"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { COUPLE_DATA } from "../weddingData";

interface EnvelopeIntroProps {
  onOpen: () => void;
}

export default function EnvelopeIntro({ onOpen }: EnvelopeIntroProps) {
  const [openingState, setOpeningState] = useState<"closed" | "opening" | "opened">("closed");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      setPrefersReducedMotion(mediaQuery.matches);
      const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
      mediaQuery.addEventListener("change", listener);
      return () => mediaQuery.removeEventListener("change", listener);
    }
  }, []);

  const handleOpen = () => {
    if (openingState !== "closed") return;

    if (typeof window !== "undefined") {
      try {
        if (!window.__weddingAudio) {
          window.__weddingAudio = new Audio("/audio/instrumental_song.mp3");
          window.__weddingAudio.loop = true;
          window.__weddingAudio.preload = "auto";
        }
        if (window.__weddingAudio.currentTime < 1) {
          window.__weddingAudio.currentTime = 37;
        }
        window.__weddingAudio.play().catch(() => {});
      } catch {
        // Fallback handled by music player listeners
      }
      window.dispatchEvent(new CustomEvent("start-wedding-music"));
    }

    if (prefersReducedMotion) {
      setOpeningState("opened");
      onOpen();
      return;
    }

    setOpeningState("opening");
    setTimeout(() => {
      setOpeningState("opened");
      onOpen();
    }, 750);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleOpen();
    }
  };

  if (openingState === "opened") return null;

  const isClicked = openingState === "opening";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#FAF4EC] transition-opacity duration-500 select-none ${
        isClicked ? "opacity-0 pointer-events-none delay-500" : "opacity-100"
      }`}
      style={{
        background: "radial-gradient(ellipse at 50% 45%, #FDF9F2 0%, #FAF4EC 55%, #EFE7DB 100%)",
      }}
    >
      <div className="relative z-20 flex flex-col items-center justify-center w-full max-w-lg px-4 text-center">
        {/* Velvet Envelope + Sculpted Gold Wax Seal with Custom A & N Monogram */}
        <div
          role="button"
          tabIndex={0}
          onClick={handleOpen}
          onKeyDown={handleKeyDown}
          aria-label={`Tap envelope to open ${COUPLE_DATA.displayNames} wedding invitation`}
          className={`relative w-[310px] sm:w-[370px] md:w-[410px] aspect-[954/572] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8E2A3E] transition-all duration-700 ease-out ${
            isClicked
              ? "scale-[1.8] sm:scale-[2.1] md:scale-[2.3] drop-shadow-[0_30px_60px_rgba(45,10,18,0.5)]"
              : "scale-100 hover:scale-[1.03] active:scale-[0.98] drop-shadow-[0_16px_32px_rgba(45,10,18,0.28)]"
          }`}
        >
          <Image
            src="/cards/avani/envelope_seal.png"
            alt="Wedding Invitation Envelope with Gold Wax Seal"
            fill
            priority
            sizes="(max-width: 640px) 320px, 420px"
            className="object-contain"
          />

          {/* Embossed Custom A & N Monogram centered exactly on the wax seal (466.5/954 = 48.9%, 286.5/572 = 50.1%) */}
          <div
            className="absolute pointer-events-none flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
            style={{ left: "48.9%", top: "50.1%", width: "14%", height: "23%" }}
            aria-hidden="true"
          >
            <div className="relative flex items-center justify-center leading-none">
              <span
                className="font-cormorant font-semibold text-[22px] sm:text-[26px] md:text-[29px] -mr-[2px] -translate-y-[4px]"
                style={{
                  color: "#5C2A04",
                  textShadow:
                    "0 1px 0 rgba(255,232,165,0.65), 0 -0.8px 0.8px rgba(48,18,0,0.45)",
                }}
              >
                A
              </span>
              <span
                className="font-alex text-[16px] sm:text-[18px] md:text-[20px] translate-y-[3px] z-10"
                style={{
                  color: "#6B3306",
                  textShadow: "0 0.8px 0 rgba(255,232,165,0.6)",
                }}
              >
                &amp;
              </span>
              <span
                className="font-cormorant font-semibold text-[22px] sm:text-[26px] md:text-[29px] -ml-[2px] translate-y-[6px]"
                style={{
                  color: "#5C2A04",
                  textShadow:
                    "0 1px 0 rgba(255,232,165,0.65), 0 -0.8px 0.8px rgba(48,18,0,0.45)",
                }}
              >
                N
              </span>
            </div>
          </div>
        </div>

        <div
          className={`mt-6 sm:mt-7 space-y-1 transition-all duration-500 ${
            isClicked ? "opacity-0 translate-y-3" : "opacity-100 translate-y-0"
          }`}
        >
          <h1 className="font-alex text-4xl sm:text-5xl md:text-6xl text-[#5A1827] leading-tight select-none">
            You&apos;re Invited
          </h1>
          <p className="font-cormorant italic text-sm sm:text-base text-[#7D4755] tracking-wide select-none">
            Tap the envelope to open your invitation
          </p>
        </div>
      </div>
    </div>
  );
}
