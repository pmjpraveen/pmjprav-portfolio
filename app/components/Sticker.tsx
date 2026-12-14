"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";

// `edge` is how far each die-cut shape reaches toward its bottom-right corner
// (the largest x + y, in sticker widths), so the fold starts on the paper.
const TOOLS = {
  figma: { name: "Figma", edge: 1.445 },
  figjam: { name: "FigJam", edge: 1.587 },
  sketch: { name: "Sketch", edge: 1.482 },
  adobexd: { name: "Adobe XD", edge: 1.835 },
  miro: { name: "Miro", edge: 1.811 },
  dovetail: { name: "Dovetail", edge: 1.575 },
  googleanalytics: { name: "Google Analytics", edge: 1.831 },
  claudecode: { name: "Claude Code", edge: 1.769 },
  chatgpt: { name: "ChatGPT", edge: 1.663 },
  claude: { name: "Claude", edge: 1.719 },
  antigravity: { name: "Antigravity", edge: 1.881 },
  visualstudiocode: { name: "VS Code", edge: 1.817 },
  github: { name: "GitHub", edge: 1.702 },
  vercel: { name: "Vercel", edge: 1.874 },
  supabase: { name: "Supabase", edge: 1.578 },
};

export type Tool = keyof typeof TOOLS;

type StickerProps = {
  tool: Tool;
  /** Resting rotation, in degrees. */
  tilt: number;
  /** Bigger, for the Tools stack; otherwise sized to sit in a line of text. */
  large?: boolean;
  /** The art is the tool's name, so it is drawn a little larger. */
  word?: boolean;
};

// Whichever sticker was picked up last sits on top.
let stack = 0;

/**
 * A die-cut sticker of a tool I work with. A corner peels up on hover, and it
 * can be pulled off and dropped anywhere on screen. It goes back on reload.
 */
export function Sticker({ tool, tilt, large = false, word = false }: StickerProps) {
  const { name, edge } = TOOLS[tool];
  const src = `/images/stickers/${tool}.png`;
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [z, setZ] = useState(0);
  const [held, setHeld] = useState(false);
  const drag = useRef<{ x: number; y: number; from: { x: number; y: number }; rect: DOMRect } | null>(null);

  function pickUp(event: PointerEvent<HTMLSpanElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY, from: offset, rect: event.currentTarget.getBoundingClientRect() };
    setHeld(true);
    setZ(++stack);
  }

  function move(event: PointerEvent<HTMLSpanElement>) {
    const start = drag.current;
    if (!start) return;
    // Keep the whole sticker on screen, so dragging never makes the page scroll sideways.
    const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
    const dx = clamp(event.clientX - start.x, -start.rect.left, document.documentElement.clientWidth - start.rect.right);
    const dy = clamp(event.clientY - start.y, -start.rect.top, window.innerHeight - start.rect.bottom);
    setOffset({ x: start.from.x + dx, y: start.from.y + dy });
  }

  function drop() {
    drag.current = null;
    setHeld(false);
  }

  const style = {
    "--edge": edge,
    // Above the sticky sidebar, so a sticker dropped there can be picked up again.
    zIndex: 20 + z,
    transform: `translate(${offset.x}px, ${offset.y}px) rotate(${tilt}deg)`,
  } as CSSProperties;

  return (
    <span
      className={["sticker", large && "sticker-lg", word && "sticker-word"].filter(Boolean).join(" ")}
      data-held={held || undefined}
      style={style}
      onPointerDown={pickUp}
      onPointerMove={move}
      onPointerUp={drop}
      onPointerCancel={drop}
    >
      <span className="sticker-face">
        <Image src={src} alt={`${name} sticker`} width={58} height={58} draggable={false} />
        {/* Printed vinyl: paper grain, then a gloss streak, both cut to the shape. */}
        <span aria-hidden="true" className="sticker-grain" style={{ maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` }} />
        <span aria-hidden="true" className="sticker-gloss" style={{ maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` }} />
      </span>
      {/* The paper's underside: the same shape, mirrored over the fold. */}
      <span aria-hidden="true" className="sticker-fold">
        <span className="sticker-flap" style={{ maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` }} />
      </span>
    </span>
  );
}
