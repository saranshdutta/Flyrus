"use client";

import { useCallback, useSyncExternalStore } from "react";
import { MOTION_OK, useMediaQuery } from "./use-media-query";

const KEY = "flyrus:videos";
const listeners = new Set<() => void>();
let turnedOn: boolean | null = null;

function readChoice(): boolean {
  if (turnedOn === null) {
    try {
      turnedOn = window.localStorage.getItem(KEY) === "on";
    } catch {
      turnedOn = false; // Storage blocked: the choice lasts for this visit.
    }
  }
  return turnedOn;
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

/**
 * Whether videos may move. They do by default. When the device asks for less
 * motion (on Windows: Animation effects off) they wait until the visitor
 * presses the hero's play button, which turns on every video and is remembered.
 */
export function useVideosOn() {
  const motionOk = useMediaQuery(MOTION_OK);
  const chosen = useSyncExternalStore(subscribe, readChoice, () => false);

  const turnOn = useCallback(() => {
    turnedOn = true;
    try {
      window.localStorage.setItem(KEY, "on");
    } catch {
      // Storage blocked: see readChoice.
    }
    listeners.forEach((notify) => notify());
  }, []);

  return { videosOn: motionOk || chosen, turnOn };
}
