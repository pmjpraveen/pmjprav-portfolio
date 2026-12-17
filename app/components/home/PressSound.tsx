"use client";

import { useEffect, type ReactNode } from "react";
import { primeCtaSound } from "../../lib/cta-sound";
import { playPress, playRelease } from "../../lib/ui-sound";

/**
 * Gives whatever it wraps a soft press sound on mouse down and a release
 * sound on mouse up. It adds no box of its own (`contents`), so layout is unchanged.
 */
export function PressSound({ children }: { children: ReactNode }) {
  useEffect(() => primeCtaSound(), []);

  return (
    <span
      className="contents"
      onPointerDown={(event) => {
        if (event.pointerType === "mouse") playPress();
      }}
      onPointerUp={(event) => {
        if (event.pointerType === "mouse") playRelease();
      }}
    >
      {children}
    </span>
  );
}
