"use client";

import React from "react";
import Image from "next/image";
import { WEDDING_FESTIVITIES } from "../weddingData";
import EventCard from "./EventCard";

export default function WeddingFestivities({ guest = false }: { guest?: boolean }) {
  const events = guest
    ? WEDDING_FESTIVITIES.filter((event) => event.id === "barat-welcome" || event.id === "wedding-ceremony")
    : WEDDING_FESTIVITIES;
  return (
    <section className="w-full my-6 flex flex-col items-center">
      {/* Section Header matching reference artwork */}
      <div className="text-center mb-6 flex flex-col items-center justify-center">
        <div className="relative w-[330px] sm:w-[450px] md:w-[520px] h-[90px] sm:h-[120px] md:h-[140px]">
          <Image
            src="/cards/avani/title_festivities.png"
            alt="Wedding Festivities"
            fill
            sizes="(max-width: 600px) 330px, 520px"
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* Celebrations Event Cards List */}
      <div className="w-full space-y-7 px-1 sm:px-2">
        {events.map((event, index) => (
          <EventCard key={event.id} event={event} index={index} />
        ))}
      </div>
    </section>
  );
}
