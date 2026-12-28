"use client";

import { useEffect, useRef, useState } from "react";
import type { Clip } from "@/config/media";
import { MOTION_OK, useMediaQuery } from "@/hooks/use-media-query";

interface LoopVideoProps {
  clip: Clip;
  /**
   * true: play whenever on screen. false: stay paused. Off-screen clips always
   * pause, and nothing downloads until the first time a clip needs to play.
   */
  active?: boolean;
  className?: string;
}

/** Muted looping clip that fades in over the still picture behind it. */
export function LoopVideo({ clip, active = true, className }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [onScreen, setOnScreen] = useState(false);
  const [started, setStarted] = useState(false);
  const motionOk = useMediaQuery(MOTION_OK);
  const shouldPlay = motionOk && active && onScreen;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      // Fast scrolling can report several changes at once; the last is current.
      (entries) => setOnScreen(entries[entries.length - 1].isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (shouldPlay) {
      video.muted = true;
      // Browsers may refuse (for example in low-power mode); the still stays.
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [shouldPlay]);

  return (
    <video
      ref={ref}
      src={clip.src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setStarted(true)}
      className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${
        started && active && motionOk ? "opacity-100" : "opacity-0"
      } ${className ?? ""}`}
    />
  );
}
