"use client";

import { m, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { MOTION_OK, useMediaQuery } from "@/hooks/use-media-query";

/**
 * Light vertical drift for a large picture. The parent must be positioned and
 * clip its overflow. Stays still when the visitor prefers reduced motion.
 */
export function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const motionOk = useMediaQuery(MOTION_OK);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <div ref={ref} className="absolute inset-0">
      <m.div
        className="absolute inset-x-0 -inset-y-[7%]"
        style={motionOk ? { y } : undefined}
      >
        {children}
      </m.div>
    </div>
  );
}
