"use client";

import { useEffect } from "react";
import { playCtaSound, primeCtaSound } from "../../lib/cta-sound";
import { PIXEL_BUTTON, PixelArrow } from "../ui/pixel-button";

type BookingButtonProps = {
  href: string;
  external: boolean;
};

/**
 * The one call to action. At rest the label is centred alone. On hover or
 * focus the arrow opens to its width while the side padding shrinks by the
 * same amount, so the label and arrow re-centre together and the button keeps
 * its size. A mouse hover also plays a short retro arpeggio.
 */
export function BookingButton({ href, external }: BookingButtonProps) {
  useEffect(() => primeCtaSound(), []);

  return (
    <a
      href={href}
      data-track="booking"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") playCtaSound();
      }}
      className={`${PIXEL_BUTTON} mt-6`}
    >
      Book an intro call
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      <PixelArrow />
    </a>
  );
}
