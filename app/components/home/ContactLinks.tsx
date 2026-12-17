"use client";

import { useEffect } from "react";
import { primeCtaSound } from "../../lib/cta-sound";
import { playTick } from "../../lib/ui-sound";
import { ContactIcon } from "./ContactIcon";

export type ContactLinkItem = { label: string; href: string; external: boolean };

/**
 * Contact icons in the same grey holder as the greeting: cool grey, 15px corners,
 * 6px padding, with 9px tiles inside. Hovering one with a mouse ticks.
 */
export function ContactLinks({ links }: { links: ContactLinkItem[] }) {
  useEffect(() => primeCtaSound(), []);

  return (
    <ul aria-label="Contact" className="flex w-fit items-center gap-1.5 self-start rounded-[15px] bg-[#f1f2f4] p-1.5">
      {links.map(({ label, href, external }) => (
        <li key={label}>
          <a
            href={href}
            title={label}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") playTick();
            }}
            className="flex size-10 items-center justify-center rounded-[9px] bg-white text-smoke transition-colors duration-150 ease-ui hover:text-ink focus-visible:text-ink"
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <ContactIcon label={label} />
            <span className="sr-only">
              {label}
              {external ? " (opens in a new tab)" : ""}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
