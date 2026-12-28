"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { COUPLE_DATA } from "../weddingData";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

export default function ScratchReveal() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isRevealed, setIsRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);
  const isScratchingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const totalScratchedAreaRef = useRef(0);

  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const targetDate = new Date(COUPLE_DATA.countdownTarget).getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  const spawnGoldParticles = useCallback(() => {
    const pCanvas = particleCanvasRef.current;
    if (!pCanvas) return;
    const pCtx = pCanvas.getContext("2d");
    if (!pCtx) return;

    const width = (pCanvas.width = pCanvas.offsetWidth || 380);
    const height = (pCanvas.height = pCanvas.offsetHeight || 190);

    const colors = ["#FFF5D6", "#FFD700", "#E8CF94", "#DFB76C", "#D4AF37", "#B8892E"];
    const particles: Particle[] = [];

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: width / 2 + (Math.random() - 0.5) * width * 0.8,
        y: height / 2 + (Math.random() - 0.5) * height * 0.8,
        vx: (Math.random() - 0.5) * 11,
        vy: (Math.random() - 0.5) * 9 - 2.5,
        size: Math.random() * 5 + 2,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const renderParticles = () => {
      pCtx.clearRect(0, 0, width, height);
      let alive = false;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        p.alpha -= 0.02;

        if (p.alpha > 0) {
          alive = true;
          pCtx.save();
          pCtx.globalAlpha = Math.max(0, p.alpha);
          pCtx.fillStyle = p.color;
          pCtx.shadowBlur = 8;
          pCtx.shadowColor = "#FFD700";
          pCtx.beginPath();
          pCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          pCtx.fill();
          pCtx.restore();
        }
      }

      if (alive) {
        requestAnimationFrame(renderParticles);
      } else {
        pCtx.clearRect(0, 0, width, height);
      }
    };

    requestAnimationFrame(renderParticles);
  }, []);

  const markRevealed = useCallback(() => {
    setIsRevealed(true);
    spawnGoldParticles();
  }, [spawnGoldParticles]);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const width = canvas.offsetWidth || 360;
    const height = canvas.offsetHeight || 180;
    const dpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.scale(dpr, dpr);

    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#E8CF94");
    gradient.addColorStop(0.2, "#DFB76C");
    gradient.addColorStop(0.45, "#FFF5D6");
    gradient.addColorStop(0.7, "#D4AF37");
    gradient.addColorStop(0.88, "#B8892E");
    gradient.addColorStop(1, "#8A611B");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    const sheen = ctx.createLinearGradient(0, 0, width * 0.85, height * 0.85);
    sheen.addColorStop(0, "rgba(255, 255, 255, 0.4)");
    sheen.addColorStop(0.5, "rgba(255, 255, 255, 0.08)");
    sheen.addColorStop(1, "rgba(70, 35, 10, 0.2)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
    for (let i = 0; i < 50; i++) {
      const sx = (i * 67 + 19) % width;
      const sy = (i * 89 + 31) % height;
      ctx.fillRect(sx, sy, 1.8, 1.8);
    }

    ctx.strokeStyle = "rgba(100, 60, 20, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(4, 4, width - 8, height - 8);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "400 36px 'Alex Brush', 'Great Vibes', 'Allura', cursive";

    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
    ctx.fillText("Scratch to Reveal", width / 2 + 1, height / 2 - 8);

    ctx.fillStyle = "#482305";
    ctx.fillText("Scratch to Reveal", width / 2, height / 2 - 9);

    ctx.font = "500 11px 'Cinzel', serif";
    ctx.fillStyle = "#5A3008";
    ctx.fillText("DATE & COUNTDOWN", width / 2, height / 2 + 24);
  }, []);

  useEffect(() => {
    initCanvas();
    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(() => {
        if (!isRevealed) initCanvas();
      });
    }
    const handleResize = () => {
      if (!isRevealed) initCanvas();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [initCanvas, isRevealed]);

  const scratchAt = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas || isRevealed) return;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const currentX = clientX - rect.left;
      const currentY = clientY - rect.top;

      const scratchRadius = 32;
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = scratchRadius * 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      ctx.beginPath();
      let strokeLength = 0;
      if (lastPosRef.current) {
        const dx = currentX - lastPosRef.current.x;
        const dy = currentY - lastPosRef.current.y;
        strokeLength = Math.sqrt(dx * dx + dy * dy);
        ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
        ctx.lineTo(currentX, currentY);
        ctx.stroke();
      } else {
        ctx.arc(currentX, currentY, scratchRadius, 0, Math.PI * 2);
        ctx.fill();
        strokeLength = scratchRadius;
      }

      lastPosRef.current = { x: currentX, y: currentY };
      totalScratchedAreaRef.current += strokeLength * (scratchRadius * 2);

      const totalCanvasArea = (canvas.offsetWidth || 360) * (canvas.offsetHeight || 180);
      if (totalScratchedAreaRef.current >= totalCanvasArea * 0.4) {
        markRevealed();
        return;
      }

      try {
        const imgData = ctx.getImageData(0, 0, Math.floor(canvas.width), Math.floor(canvas.height));
        const data = imgData.data;
        let transparent = 0;
        const step = 36;
        const total = Math.floor(data.length / (4 * step));
        for (let i = 3; i < data.length; i += 4 * step) {
          if (data[i] < 128) transparent++;
        }
        if (transparent / total >= 0.4) {
          markRevealed();
        }
      } catch {
        // Fallback handled above
      }
    },
    [isRevealed, markRevealed]
  );

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isScratchingRef.current = true;
    setIsScratching(true);
    lastPosRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isScratchingRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };
  const handleMouseUp = () => {
    isScratchingRef.current = false;
    setIsScratching(false);
    lastPosRef.current = null;
  };
  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 1) {
      isScratchingRef.current = true;
      setIsScratching(true);
      lastPosRef.current = null;
      scratchAt(e.touches[0].clientX, e.touches[0].clientY);
    }
  };
  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!isScratchingRef.current || e.touches.length !== 1) return;
    scratchAt(e.touches[0].clientX, e.touches[0].clientY);
  };
  const handleTouchEnd = () => {
    isScratchingRef.current = false;
    setIsScratching(false);
    lastPosRef.current = null;
  };

  if (!mounted) return null;

  return (
    <div className="w-full flex flex-col items-center pt-2 pb-3">
      <div
        ref={containerRef}
        className="relative w-full max-w-[360px] sm:max-w-[400px] min-h-[178px] sm:min-h-[188px] overflow-hidden select-none border-2 border-[#D4AF37]/80 shadow-md cursor-grab active:cursor-grabbing"
      >
        {/* Revealed Content */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF9] via-[#FAF5ED] to-[#FFFDF9] flex flex-col items-center justify-between p-3 text-center">
          <div className="flex flex-col items-center pt-1">
            <p className="font-cinzel text-[10px] uppercase tracking-[0.2em] text-[#7A4515] font-bold">
              Wedding Date
            </p>
            <p className="font-cinzel text-xl sm:text-2xl font-black text-[#38203F] tracking-[0.14em] uppercase lining-nums leading-none my-1">
              {COUPLE_DATA.weddingDateDisplay}
            </p>
          </div>

          <div className="w-4/5 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent my-1" />

          <div className="w-full pb-1">
            <div className="grid grid-cols-4 gap-2 w-full max-w-[340px] mx-auto">
              <div className="bg-white/95 border border-[#D4AF37]/40 shadow-xs flex flex-col items-center justify-center py-2 px-1 text-center">
                <span className="font-sans font-black text-2xl sm:text-3xl text-[#38203F] lining-nums leading-none">
                  {String(timeLeft.days).padStart(2, "0")}
                </span>
                <span className="font-cinzel text-[9px] uppercase tracking-wider text-[#7A4515] font-bold mt-1">
                  Days
                </span>
              </div>

              <div className="bg-white/95 border border-[#D4AF37]/40 shadow-xs flex flex-col items-center justify-center py-2 px-1 text-center">
                <span className="font-sans font-black text-2xl sm:text-3xl text-[#38203F] lining-nums leading-none">
                  {String(timeLeft.hours).padStart(2, "0")}
                </span>
                <span className="font-cinzel text-[9px] uppercase tracking-wider text-[#7A4515] font-bold mt-1">
                  Hours
                </span>
              </div>

              <div className="bg-white/95 border border-[#D4AF37]/40 shadow-xs flex flex-col items-center justify-center py-2 px-1 text-center">
                <span className="font-sans font-black text-2xl sm:text-3xl text-[#38203F] lining-nums leading-none">
                  {String(timeLeft.minutes).padStart(2, "0")}
                </span>
                <span className="font-cinzel text-[9px] uppercase tracking-wider text-[#7A4515] font-bold mt-1">
                  Minutes
                </span>
              </div>

              <div className="bg-white/95 border border-[#D4AF37]/40 shadow-xs flex flex-col items-center justify-center py-2 px-1 text-center">
                <span className="font-sans font-black text-2xl sm:text-3xl text-[#8E1F4A] lining-nums leading-none">
                  {String(timeLeft.seconds).padStart(2, "0")}
                </span>
                <span className="font-cinzel text-[9px] uppercase tracking-wider text-[#7A4515] font-bold mt-1">
                  Seconds
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Gold Metallic Foil Scratch Canvas */}
        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onClick={markRevealed}
          className={`absolute inset-0 w-full h-full z-10 transition-all duration-700 touch-none ${
            isRevealed ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
          }`}
          style={{ cursor: isScratching ? "grabbing" : "grab" }}
          aria-label="Interactive scratch card: scratch to reveal the wedding date and countdown"
        />

        {/* Bursting Golden Particles */}
        <canvas
          ref={particleCanvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-20"
        />
      </div>
    </div>
  );
}
