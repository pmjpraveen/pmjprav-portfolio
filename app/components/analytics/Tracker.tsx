"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const IGNORE = "analytics:ignore";

function send(data: Record<string, unknown>) {
  navigator.sendBeacon("/api/track", JSON.stringify(data));
}

/** Storage can be blocked; then every page view just counts as its own visit. */
function firstViewOfVisit(): boolean {
  try {
    if (sessionStorage.getItem("analytics:visit")) return false;
    sessionStorage.setItem("analytics:visit", "1");
  } catch {}
  return true;
}

/** `?ref=linkedin` on a shared link wins over the browser's referrer. */
function source(): string {
  const params = new URLSearchParams(location.search);
  const tag = params.get("ref") ?? params.get("utm_source");
  if (tag) return tag;
  const referrer = URL.parse(document.referrer)?.hostname.replace(/^www\./, "");
  return referrer && referrer !== location.hostname ? referrer : "direct";
}

function ignored(): boolean {
  try {
    return localStorage.getItem(IGNORE) === "1";
  } catch {
    return false;
  }
}

/** Counts page views, time on page, reading to the end, and the main actions. */
export function Tracker() {
  const path = usePathname();

  useEffect(() => {
    if (path === "/analytics") {
      // Whoever opens the dashboard is the owner: stop counting this browser.
      try {
        localStorage.setItem(IGNORE, "1");
      } catch {}
      return;
    }
    if (ignored()) return;

    let since = document.visibilityState === "visible" ? Date.now() : 0;
    let finished = false;
    let reported = false;
    let viewed = false;

    // Deferred, so React's development double-mount counts once.
    const timer = setTimeout(() => {
      viewed = true;
      const visit = firstViewOfVisit();
      send({ type: "view", path, visit, source: visit ? source() : undefined });
    });

    function flush() {
      if (!viewed) return;
      const seconds = since ? (Date.now() - since) / 1000 : 0;
      since = 0;
      send({ type: "leave", path, seconds, finished: finished && !reported });
      reported ||= finished;
    }
    function onVisibility() {
      if (document.visibilityState === "hidden") flush();
      else since = Date.now();
    }
    // Capture phase, so scrolling inside the case-study sheet counts too.
    function onScroll(event: Event) {
      const target = event.target;
      const box = target === document ? document.documentElement : (target as HTMLElement);
      if (box.clientHeight < window.innerHeight / 2) return;
      if ((box.scrollTop + box.clientHeight) / box.scrollHeight > 0.9) finished = true;
    }
    function onClick(event: MouseEvent) {
      const element = (event.target as Element).closest<HTMLElement>("a, [data-track]");
      if (!element) return;
      const href = element.getAttribute("href") ?? "";
      const action =
        element.dataset.track ??
        (href.startsWith("mailto:")
          ? "email"
          : href.endsWith("/resume.pdf")
            ? "resume"
            : href.startsWith("http") && URL.parse(href)?.host !== location.host
              ? "outbound"
              : null);
      if (action) send({ type: "action", path, action });
    }

    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("scroll", onScroll, true);
    document.addEventListener("click", onClick, true);
    return () => {
      clearTimeout(timer);
      if (document.visibilityState === "visible") flush();
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("scroll", onScroll, true);
      document.removeEventListener("click", onClick, true);
    };
  }, [path]);

  return null;
}
