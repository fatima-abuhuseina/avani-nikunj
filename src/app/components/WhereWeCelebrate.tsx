"use client";

import React, { useState, useEffect, useRef } from "react";
import { MapPin, Navigation } from "lucide-react";
import { COUPLE_DATA, VENUES_DATA } from "../weddingData";

export default function WhereWeCelebrate({ guest = false }: { guest?: boolean }) {
  const venues = guest ? VENUES_DATA.filter((venue) => venue.id === "anmol-farm") : VENUES_DATA;
  const [selectedVenueIndex, setSelectedVenueIndex] = useState(guest ? 0 : 2); // Default to Wedding Ceremony (Anmol Farm)
  const [mapSizeKey, setMapSizeKey] = useState(0);
  const mapWrapperRef = useRef<HTMLDivElement>(null);
  const lastWidthRef = useRef<number>(0);

  const currentVenue = venues[selectedVenueIndex];

  // Force Google Maps iframe to refit cleanly when viewport resizes across breakpoints (e.g., mobile rotation or DevTools device switch)
  useEffect(() => {
    const el = mapWrapperRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    let timer: ReturnType<typeof setTimeout> | null = null;
    const ro = new ResizeObserver((entries) => {
      const width = Math.round(entries[0]?.contentRect.width ?? 0);
      if (width <= 0) return;
      if (lastWidthRef.current === 0) {
        lastWidthRef.current = width;
        return;
      }
      if (Math.abs(width - lastWidthRef.current) > 20) {
        lastWidthRef.current = width;
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          setMapSizeKey((k) => k + 1);
        }, 200);
      }
    });

    ro.observe(el);
    return () => {
      ro.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <section
      id="where-we-celebrate"
      aria-label="Where We Celebrate"
      className="relative z-30 w-full py-10 px-3 sm:px-6 flex flex-col items-center text-center border-t border-[#D4AF37]/30 bg-[#FAF5ED] box-border"
    >
      <h2 className="font-alex text-5xl sm:text-6xl md:text-7xl text-[#3D1E2F] leading-tight my-1">
        Join Us Here
      </h2>

      {/* Venue Switcher Tabs — Single Balanced Row down to 320px */}
      <div className={`grid ${guest ? "grid-cols-1" : "grid-cols-3"} gap-1.5 sm:gap-2 w-full max-w-lg my-4 min-w-0`}>
        {venues.map((venue, idx) => (
          <button
            key={venue.id}
            type="button"
            onClick={() => setSelectedVenueIndex(idx)}
            className={`min-h-[44px] px-1 sm:px-3 py-2 font-cinzel text-[9px] sm:text-[11px] leading-tight font-bold tracking-[0.05em] uppercase transition-all cursor-pointer border rounded-md flex items-center justify-center text-center min-w-0 ${
              selectedVenueIndex === idx
                ? "bg-[#38203F] text-white border-[#B78D5B] shadow-sm"
                : "bg-white text-[#553443] border-[#B78D5B]/45 hover:bg-[#FFFDF9]"
            }`}
          >
            <span className="truncate whitespace-normal">{venue.shortName}</span>
          </button>
        ))}
      </div>

      {/* Selected Venue Card Summary */}
      <div className="w-full max-w-lg mb-4 px-3 py-3 rounded-lg bg-white/85 border border-[#D4AF37]/35 space-y-1 box-border">
        <p className="font-cinzel text-[10px] font-bold uppercase tracking-[0.18em] text-[#7A4515]">
          {currentVenue.eventsHosted}
        </p>
        <p className="font-serif font-bold text-xl sm:text-2xl text-[#38203F] leading-tight">
          {currentVenue.name}
        </p>
        <p className="font-sans font-medium text-[13px] sm:text-[14px] text-[#4A3831] leading-snug text-balance">
          <MapPin className="inline-block w-3.5 h-3.5 -mt-0.5 mr-1 text-[#8E1F4A]" />
          {currentVenue.address}
        </p>
      </div>

      {/* Interactive Google Map — Bulletproof Edge-to-Edge Fit on All Screen Sizes */}
      <div
        ref={mapWrapperRef}
        className="relative block w-full max-w-lg min-w-0 h-[260px] sm:h-[310px] rounded-xl border-2 border-[#D4AF37]/60 bg-[#ECE5DA] mb-5 overflow-hidden shadow-md box-border"
        style={{ contain: "layout size style" }}
      >
        <iframe
          key={`${currentVenue.id}-${mapSizeKey}`}
          title={`Map of ${currentVenue.name}`}
          src={currentVenue.embedUrl}
          width="100%"
          height="100%"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            border: 0,
            display: "block",
          }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* Get Directions CTA */}
      <div className="mb-8">
        <a
          href={currentVenue.mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-md font-cinzel text-xs font-bold tracking-[0.2em] uppercase bg-gradient-to-r from-[#9C4D26] via-[#B85D30] to-[#9C4D26] text-white hover:brightness-110 active:scale-95 transition-all border border-[#7A4515]/40 shadow-sm"
        >
          <Navigation className="w-3.5 h-3.5 text-[#FFE8D6]" />
          <span>Get Directions</span>
        </a>
      </div>

      {/* Warm Regards / Invitees Section */}
      <div className="pt-8 border-t border-[#D4AF37]/30 w-full max-w-lg flex flex-col items-center">
        <h3 className="font-alex text-5xl sm:text-6xl text-[#3D1E2F] leading-tight mb-2">
          Warm Regards
        </h3>
        <p className="font-cinzel text-[10px] uppercase tracking-[0.22em] font-bold text-[#7A4515] mb-3">
          With Love &amp; Best Compliments From
        </p>
        <div className="space-y-1 text-center mb-6">
          {COUPLE_DATA.invitees.map((name) => (
            <p
              key={name}
              className="font-serif font-bold text-lg sm:text-xl text-[#38203F]"
            >
              {name}
            </p>
          ))}
        </div>

        {/* Ornamental Footer Divider */}
        <div className="flex items-center justify-center gap-3 w-44 my-2">
          <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-[#D4AF37]/70" />
          <span className="font-alex text-2xl text-[#8E1F4A]">{COUPLE_DATA.monogram}</span>
          <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-[#D4AF37]/70" />
        </div>
        <p className="font-cormorant italic text-sm text-[#7D4755] mt-1 pb-4">
          We eagerly await your gracious presence &amp; blessings
        </p>
      </div>
    </section>
  );
}
