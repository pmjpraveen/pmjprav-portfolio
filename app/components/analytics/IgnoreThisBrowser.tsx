"use client";

import { useEffect } from "react";
import { IGNORE } from "./Tracker";

/** Whoever can open the dashboard is the owner: stop counting this browser. */
export function IgnoreThisBrowser() {
  useEffect(() => {
    try {
      localStorage.setItem(IGNORE, "1");
    } catch {}
  }, []);
  return null;
}
