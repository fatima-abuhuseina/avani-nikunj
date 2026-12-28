"use client";

import React, { useEffect, useState } from "react";

interface Petal {
  id: number;
  left: number;
  size: number;
  animationDuration: number;
  delay: number;
  opacity: number;
  rotation: number;
  color: string;
}

const PETAL_COLORS = [
  "#8E2A3E",
  "#A73C52",
  "#781E30",
  "#B84E66",
  "#C75670",
  "#6E1B28",
  "#D4AF37",
  "#7C8B68",
];

export default function FloralPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const generated: Petal[] = Array.from({ length: 16 }).map((_, index) => ({
      id: index,
      left: Math.random() * 100,
      size: 9 + Math.random() * 11,
      animationDuration: 11 + Math.random() * 13,
      delay: Math.random() * 9,
      opacity: 0.35 + Math.random() * 0.45,
      rotation: Math.random() * 360,
      color: PETAL_COLORS[index % PETAL_COLORS.length],
    }));
    setPetals(generated);
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[5] overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="petal-item absolute -top-10"
          style={{
            left: `${petal.left}%`,
            width: `${petal.size}px`,
            height: `${petal.size * 1.3}px`,
            opacity: petal.opacity,
            animation: `petalDrift ${petal.animationDuration}s linear infinite`,
            animationDelay: `${petal.delay}s`,
            transform: `rotate(${petal.rotation}deg)`,
          }}
        >
          <svg viewBox="0 0 30 40" fill="none" className="w-full h-full">
            <path
              d="M15 0 C25 8, 30 22, 20 35 C10 42, 2 32, 5 18 C7 8, 10 2, 15 0 Z"
              fill={petal.color}
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
