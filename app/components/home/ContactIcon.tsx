/*
 * Pixel icons from pixelarticons (https://pixelarticons.com), MIT licence,
 * © 2019 Gerrit Halfmann. Drawn on a 24px grid, so they stay crisp at 24px.
 */
const PATHS: Record<string, string> = {
  Email:
    "M6 8h2v2H6zm2 2h2v2H8zm10-2h-2v2h2zm-2 2h-2v2h2zm-6 2h4v2h-4zM2 6h2v12H2zm18 0h2v12h-2zM4 4h16v2H4zm0 14h16v2H4z",
  LinkedIn:
    "M7 22H1V8h6v14Zm12-12h-8v10h2v-8h4v2h-2v8H9V8h10v2Zm4 12h-6v-8h2v6h2v-8h2v10ZM3 20h2V10H3v10Zm18-8h-2v-2h2v2ZM5 7H3V5h2v2ZM3 5H1V3h2v2Zm4 0H5V3h2v2ZM5 3H3V1h2v2Z",
  GitHub:
    "M5 2h4v2H7v2H5V2Zm0 10H3V6h2v6Zm2 2H5v-2h2v2Zm2 2v-2H7v2H3v-2H1v2h2v2h4v4h2v-4h2v-2H9Zm0 0v2H7v-2h2Zm6-12v2H9V4h6Zm4 2h-2V4h-2V2h4v4Zm0 6V6h2v6h-2Zm-2 2v-2h2v2h-2Zm-2 2v-2h2v2h-2Zm0 2h-2v-2h2v2Zm0 0h2v4h-2v-4Z",
};

/** The pixel icon for a contact link; a link without one falls back to its first letter. */
export function ContactIcon({ label }: { label: string }) {
  const path = PATHS[label];
  if (!path) {
    return (
      <span aria-hidden="true" className="text-body-sm font-medium">
        {label[0]}
      </span>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-6">
      <path d={path} />
    </svg>
  );
}
