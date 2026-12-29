"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

/** Aircraft window. Its shade slides up the first time it comes into view. */
export function CabinWindow({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  return (
    <m.div
      className="cabin-window"
      initial="closed"
      whileInView="open"
      viewport={{ once: true, amount: 0.45 }}
    >
      <div className="cabin-window-pane">
        {children}
        <m.div
          data-shade
          aria-hidden="true"
          className="cabin-window-shade"
          variants={{ closed: { y: "0%" }, open: { y: "-90%" } }}
          transition={{ duration: 1.1, delay, ease: [0.6, 0.05, 0.2, 1] }}
        />
      </div>
    </m.div>
  );
}
