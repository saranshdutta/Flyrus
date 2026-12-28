"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Live media query. Returns false on the server and during hydration. */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const CAN_HOVER = "(hover: hover) and (pointer: fine)";
