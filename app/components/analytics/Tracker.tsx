"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export const IGNORE = "analytics:ignore";

function send(data: Record<string, unknown>) {
  navigator.sendBeacon("/api/track", JSON.stringify(data));
}

/**
 * A visit is one browser tab. `explored` is sent once, when the visit reaches a
 * second page. Storage can be blocked; then every view counts as its own visit.
 */
function visitStep(path: string): { visit: boolean; explored: boolean } {
  try {
    const landing = sessionStorage.getItem("analytics:visit");
    if (landing !== null) {
      // "" once counted; "1" is left over from before the landing page was kept.
      const explored = landing.startsWith("/") && landing !== path;
      if (explored) sessionStorage.setItem("analytics:visit", "");
      return { visit: false, explored };
    }
    sessionStorage.setItem("analytics:visit", path);
  } catch {}
  return { visit: true, explored: false };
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
  // A case study opens as a sheet over the current page, which never goes away.
  const trail = useRef({ path: "", beneath: "", returning: false });

  useEffect(() => {
    const step = trail.current;
    if (step.path !== path) {
      const isCaseStudy = path.startsWith("/work/");
      if (isCaseStudy && step.path && !step.path.startsWith("/work/")) step.beneath = step.path;
      step.returning = !isCaseStudy && path === step.beneath;
      if (!isCaseStudy) step.beneath = "";
      step.path = path;
    }

    if (path === "/analytics" || ignored()) return;

    let since = document.visibilityState === "visible" ? Date.now() : 0;
    let finished = false;
    let reported = false;
    let viewed = false;

    // Deferred, so React's development double-mount counts once.
    const timer = setTimeout(() => {
      viewed = true;
      // Closing a case study isn't a new view; time on the page still adds up.
      if (step.returning) return;
      const { visit, explored } = visitStep(path);
      send({ type: "view", path, visit, explored, source: visit ? source() : undefined });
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
