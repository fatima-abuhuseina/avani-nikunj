"use client";

import React from "react";
import Image from "next/image";
import { Navigation } from "lucide-react";
import { WeddingEvent } from "../weddingData";

interface EventCardProps {
  event: WeddingEvent;
  index: number;
}

export default function EventCard({ event, index }: EventCardProps) {
  return (
    <div className="w-full flex flex-col items-center">
      {/* Pure 9:16 High-Resolution Baked Event Card (matching reference V3) */}
      <article
        className="relative w-full max-w-[540px] mx-auto aspect-[9/16] overflow-hidden rounded-2xl border-2 border-[#D4AF37]/70 shadow-2xl bg-[#FAF5ED] group transition-all duration-300 hover:shadow-[0_20px_50px_rgba(212,175,55,0.28)]"
        aria-label={`${event.title} — ${event.dateStr}`}
      >
        <Image
          src={event.cardImage}
          alt={`${event.title} — ${event.dateStr} at ${event.venueName}`}
          fill
          priority={index < 2}
          sizes="(max-width: 640px) 100vw, 540px"
          className="object-cover object-center w-full h-full"
        />
      </article>

      {/* Clean subtle directions link directly beneath the framed card */}
      <a
        href={event.mapLink}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2.5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/90 border border-[#D4AF37]/50 text-[#6E3F14] font-cinzel text-[10px] font-bold tracking-[0.16em] uppercase shadow-xs hover:bg-white hover:border-[#C59A4E] transition-all active:scale-95"
      >
        <Navigation className="w-3 h-3 text-[#8E1F4A]" />
        <span>{event.venueName} · Directions</span>
      </a>
    </div>
  );
}
