"use client";

import Image from "next/image";
import type { PointerEvent } from "react";

const SRC = "/images/wall-of-portfolios-2026.webp";
const TILT = 18; // degrees at the edge

/** The Wall of Portfolios seal: tilts toward the pointer, with a moving glare. */
export function PortfolioBadge({ className = "" }: { className?: string }) {
  function move(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse") return;
    const link = event.currentTarget;
    const box = link.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    link.style.setProperty("--rx", `${(0.5 - y) * TILT * 2}deg`);
    link.style.setProperty("--ry", `${(x - 0.5) * TILT * 2}deg`);
    link.style.setProperty("--gx", `${x * 100}%`);
    link.style.setProperty("--gy", `${y * 100}%`);
  }

  function reset(event: PointerEvent<HTMLAnchorElement>) {
    for (const name of ["--rx", "--ry", "--gx", "--gy"]) event.currentTarget.style.removeProperty(name);
  }

  return (
    <a
      href="https://www.wallofportfolios.in/portfolios/praveenkumar-jogannavar/"
      target="_blank"
      rel="noreferrer"
      onPointerMove={move}
      onPointerLeave={reset}
      className={`seal ${className}`}
    >
      <span className="seal-body">
        <Image src={SRC} alt="Featured on Wall of Portfolios, 2026" width={96} height={181} />
        <span aria-hidden="true" className="seal-glare" style={{ maskImage: `url(${SRC})` }} />
      </span>
    </a>
  );
}
