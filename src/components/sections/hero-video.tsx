"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { heroVideo } from "@/config/media";
import { site } from "@/config/site";
import { MOTION_OK, useMediaQuery } from "@/hooks/use-media-query";

/**
 * Background video. The poster is already painted underneath, and is the
 * video's first frame, so the hand-over is invisible. With reduced motion the
 * video is never requested.
 */
export function HeroVideo() {
  const motionOk = useMediaQuery(MOTION_OK);
  return motionOk ? <PlayingVideo /> : null;
}

function PlayingVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  const [paused, setPaused] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver((entries) =>
      setOnScreen(entries[entries.length - 1].isIntersecting),
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (onScreen && !paused) {
      video.muted = true;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [onScreen, paused]);

  return (
    <>
      <video
        ref={ref}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setStarted(true)}
        className={`absolute inset-0 -z-20 size-full object-cover transition-opacity duration-500 ${
          started ? "opacity-100" : "opacity-0"
        }`}
      >
        <source src={heroVideo.webm} type="video/webm" />
        <source src={heroVideo.mp4} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? site.labels.playVideo : site.labels.pauseVideo}
        className="absolute right-3 bottom-3 z-10 grid size-11 cursor-pointer place-items-center rounded-sm text-white/75 transition-colors hover:text-white sm:right-6 sm:bottom-6"
      >
        {paused ? (
          <Play aria-hidden="true" size={20} />
        ) : (
          <Pause aria-hidden="true" size={20} />
        )}
      </button>
    </>
  );
}
