"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { heroVideo } from "@/config/media";
import { site } from "@/config/site";
import { useVideosOn } from "@/hooks/use-videos-on";

/**
 * Background video. The poster is already painted underneath, and is the
 * video's first frame, so the hand-over is invisible. When the device asks for
 * less motion nothing downloads until the visitor presses play.
 */
export function HeroVideo() {
  const { videosOn, turnOn } = useVideosOn();
  const hydrated = useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  );
  if (videosOn) return <PlayingVideo />;
  return hydrated ? (
    <VideoButton playing={false} showLabel onClick={turnOn} />
  ) : null;
}

const noSubscription = () => () => {};

function VideoButton({
  playing,
  showLabel = false,
  onClick,
}: {
  playing: boolean;
  showLabel?: boolean;
  onClick: () => void;
}) {
  const Icon = playing ? Pause : Play;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={playing ? site.labels.pauseVideo : site.labels.playVideo}
      className="absolute right-3 bottom-3 z-10 flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-sm px-3 text-white/80 transition-colors hover:text-white sm:right-6 sm:bottom-6"
    >
      <Icon aria-hidden="true" size={20} />
      {showLabel && (
        <span aria-hidden="true" className="text-[0.9375rem] font-medium">
          {site.labels.playVideoShort}
        </span>
      )}
    </button>
  );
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
      video.play().catch((error: DOMException) => {
        // Autoplay blocked by the browser: offer the play button instead.
        if (error.name === "NotAllowedError") setPaused(true);
      });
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
      <VideoButton
        playing={!paused}
        showLabel={paused && !started}
        onClick={() => setPaused((value) => !value)}
      />
    </>
  );
}
