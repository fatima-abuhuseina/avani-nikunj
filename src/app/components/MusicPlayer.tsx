"use client";

import React, { useState, useRef, useEffect } from "react";
import { Music, VolumeX } from "lucide-react";

interface MusicPlayerProps {
  src?: string;
  startTime?: number;
}

declare global {
  interface Window {
    __weddingAudio?: HTMLAudioElement;
  }
}

export default function MusicPlayer({
  src = "/audio/instrumental_song.mp3",
  startTime = 37,
}: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let audio = window.__weddingAudio;
    if (!audio) {
      audio = new Audio();
      window.__weddingAudio = audio;
    }

    if (audio.src !== window.location.origin + src && !audio.src.endsWith(src)) {
      audio.src = src;
    }
    audio.loop = true;
    audio.preload = "auto";
    audioRef.current = audio;

    const setInitialTime = () => {
      if (startTime > 0 && audio && audio.currentTime < 1) {
        try {
          audio.currentTime = startTime;
        } catch {
          // ignore
        }
      }
    };

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener("loadedmetadata", setInitialTime);
    audio.addEventListener("canplay", setInitialTime);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    const startAudio = () => {
      if (!audio) return;
      if (startTime > 0 && audio.currentTime < 1) {
        try {
          audio.currentTime = startTime;
        } catch {
          // ignore
        }
      }
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    };

    const handleEnvelopeOpen = () => startAudio();
    const handleUserGesture = () => {
      if (audio && audio.paused) {
        startAudio();
      }
    };

    window.addEventListener("start-wedding-music", handleEnvelopeOpen);
    window.addEventListener("pointerdown", handleUserGesture, { passive: true });
    window.addEventListener("click", handleUserGesture, { passive: true });
    window.addEventListener("touchstart", handleUserGesture, { passive: true });
    window.addEventListener("keydown", handleUserGesture, { passive: true });

    return () => {
      window.removeEventListener("start-wedding-music", handleEnvelopeOpen);
      window.removeEventListener("pointerdown", handleUserGesture);
      window.removeEventListener("click", handleUserGesture);
      window.removeEventListener("touchstart", handleUserGesture);
      window.removeEventListener("keydown", handleUserGesture);
      audio?.removeEventListener("loadedmetadata", setInitialTime);
      audio?.removeEventListener("canplay", setInitialTime);
      audio?.removeEventListener("play", onPlay);
      audio?.removeEventListener("pause", onPause);
    };
  }, [src, startTime]);

  const toggleMusic = (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current || window.__weddingAudio;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      if (startTime > 0 && audio.currentTime < 1) {
        audio.currentTime = startTime;
      }
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[120]">
      <button
        type="button"
        onClick={toggleMusic}
        className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-transform duration-300 shadow-xl backdrop-blur-md border active:scale-90 cursor-pointer ${
          isPlaying
            ? "bg-[#3D1420]/90 text-[#E5B25D] border-[#B78D5B]/70 ring-2 ring-[#B78D5B]/30"
            : "bg-[#250C14]/90 text-[#E5B25D]/60 hover:text-[#E5B25D] border-[#B78D5B]/40"
        }`}
        aria-label={isPlaying ? "Mute Music" : "Play Music"}
        title={isPlaying ? "Mute Music" : "Play Music"}
      >
        {isPlaying ? (
          <Music className="w-5 h-5 text-[#E5B25D] animate-spin [animation-duration:4s]" />
        ) : (
          <VolumeX className="w-5 h-5 text-[#E5B25D]/70" />
        )}
      </button>
    </div>
  );
}
