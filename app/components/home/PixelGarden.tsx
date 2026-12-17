"use client";

import { useEffect, useState } from "react";
import { PALETTE, PLANTS } from "../../content/pixel-plants";

const SLOTS = 5;
const FADE_MS = 450; // matches the 0.4s transition, plus a beat before the swap

function Plant({ rows }: { rows: string[] }) {
  return (
    <svg
      viewBox="0 0 9 9"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="block w-6 transition-transform duration-200 ease-out group-hover:-translate-y-[3px] lg:w-7"
    >
      {rows.flatMap((row, y) =>
        [...row].map((cell, x) => (cell === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={PALETTE[cell]} />)),
      )}
    </svg>
  );
}

/**
 * Five pixel plants. Every two to three seconds one of them (never the same
 * slot twice running) fades out and shrinks, becomes a plant that none of the
 * others is showing, and fades back in.
 */
export function PixelGarden() {
  const [shown, setShown] = useState<number[]>([0, 3, 6, 9, 12]);
  const [hidden, setHidden] = useState<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = -1;
    let timer: ReturnType<typeof setTimeout>;
    let swapTimer: ReturnType<typeof setTimeout>;

    const swap = () => {
      const slots = Array.from({ length: SLOTS }, (_, i) => i).filter((i) => i !== last);
      const slot = slots[Math.floor(Math.random() * slots.length)];
      last = slot;
      setHidden(slot);
      swapTimer = setTimeout(() => {
        setShown((current) => {
          const free = PLANTS.map((_, i) => i).filter((i) => !current.includes(i));
          const next = free[Math.floor(Math.random() * free.length)];
          return current.map((plant, i) => (i === slot ? next : plant));
        });
        setHidden(null);
      }, FADE_MS);
      timer = setTimeout(swap, 2000 + Math.random() * 1000);
    };

    timer = setTimeout(swap, 2000 + Math.random() * 1000);
    return () => {
      clearTimeout(timer);
      clearTimeout(swapTimer);
    };
  }, []);

  return (
    <div aria-hidden="true" className="flex items-center gap-1.5">
      {shown.map((plant, slot) => (
        <span
          key={slot}
          className="group block transition-[opacity,transform] duration-[400ms] ease-out motion-reduce:transition-none"
          style={hidden === slot ? { opacity: 0, transform: "scale(0.8)" } : undefined}
        >
          <Plant rows={PLANTS[plant]} />
        </span>
      ))}
    </div>
  );
}
