/** The pill style of "Book an intro call", shared so other primary buttons match it. */
export const PIXEL_BUTTON =
  "group inline-flex items-center justify-center rounded-full bg-ink px-6 py-2 font-pixel text-body-sm leading-body-sm text-eggshell transition-[padding,opacity] duration-200 ease-ui hover:px-[calc(1.5rem-0.45em)] hover:opacity-85 focus-visible:px-[calc(1.5rem-0.45em)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:transition-none";

/** The ↗ that opens on hover or focus. */
export function PixelArrow() {
  return (
    <>
      {/* The arrow is the font's own ↗ (0.57em wide), so it shares the pixel style. */}
      <span className="inline-flex w-0 overflow-hidden transition-[width,margin] duration-200 ease-ui group-hover:ml-[0.3em] group-hover:w-[0.6em] group-focus-visible:ml-[0.3em] group-focus-visible:w-[0.6em] motion-reduce:transition-none">
        <span
          aria-hidden="true"
          className="-translate-x-0.5 translate-y-0.5 opacity-0 transition-[opacity,translate] duration-150 ease-ui group-hover:translate-0 group-hover:opacity-100 group-focus-visible:translate-0 group-focus-visible:opacity-100 motion-reduce:translate-0 motion-reduce:transition-opacity"
        >
          ↗
        </span>
      </span>
    </>
  );
}
