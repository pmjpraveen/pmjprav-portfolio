"use client";

import { useEffect, useSyncExternalStore } from "react";
import { IGNORE } from "./Tracker";

const CHANGED = "analytics:changed";

function read(): string | null {
  try {
    return localStorage.getItem(IGNORE);
  } catch {
    return null;
  }
}

function write(value: "0" | "1") {
  try {
    localStorage.setItem(IGNORE, value);
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CHANGED));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  return () => window.removeEventListener(CHANGED, onChange);
}

/**
 * Whoever can open the dashboard is the owner, so this browser stops being
 * counted, unless they switch counting back on to test it.
 */
export function IgnoreThisBrowser() {
  const counted = useSyncExternalStore(subscribe, read, () => null) === "0";

  useEffect(() => {
    if (read() === null) write("1");
  }, []);

  return (
    <p className="flex flex-wrap items-center gap-3 border-y border-stone py-3 text-body-sm">
      <span role="status">
        {counted
          ? "This browser is being counted. Your own clicks show up in these numbers."
          : "This browser is not counted, so your own clicks don’t show up here."}
      </span>
      <button
        type="button"
        onClick={() => write(counted ? "1" : "0")}
        className="rounded-full bg-warm-taupe px-3 py-1.5 text-body-sm text-ink transition-opacity duration-150 ease-ui hover:opacity-75"
      >
        {counted ? "Stop counting it" : "Count it for testing"}
      </button>
    </p>
  );
}
