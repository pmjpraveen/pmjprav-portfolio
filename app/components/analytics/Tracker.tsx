"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export const IGNORE = "analytics:ignore";

function send(data: Record<string, unknown>) {
  navigator.sendBeacon("/api/track", JSON.stringify(data));
}

const VISIT = "analytics:visit";
const IDLE_LIMIT = 30 * 60 * 1000;

type Visit = { last: number; landing: string; tag: string };

/** The tag on a shared link: `?ref=linkedin` or `utm_source`. */
function linkTag(): string {
  const params = new URLSearchParams(location.search);
  return params.get("ref") ?? params.get("utm_source") ?? "";
}

/**
 * A visit lasts until 30 quiet minutes pass, across tabs; a differently tagged
 * link starts a new one. `explored` is sent once, when the visit reaches a
 * second page. Storage can be blocked; then every view counts as its own visit.
 */
function visitStep(path: string): { visit: boolean; explored: boolean } {
  try {
    const now = Date.now();
    const tag = linkTag();
    const saved = JSON.parse(localStorage.getItem(VISIT) ?? "null") as Visit | null;
    const current = saved && now - saved.last < IDLE_LIMIT && (!tag || tag === saved.tag) ? saved : null;
    // `landing` is emptied once the visit has explored.
    const explored = Boolean(current?.landing && current.landing !== path);
    const next = current
      ? { ...current, last: now, landing: explored ? "" : current.landing }
      : { last: now, landing: path, tag };
    localStorage.setItem(VISIT, JSON.stringify(next));
    return { visit: !current, explored };
  } catch {
    return { visit: true, explored: false };
  }
}

/**
 * A click on the résumé, email, booking or an outside link is engagement too,
 * so it ends the bounce just like a second page would. True the first time only.
 */
function exploreByAction(): boolean {
  try {
    const saved = JSON.parse(localStorage.getItem(VISIT) ?? "null") as Visit | null;
    if (!saved?.landing) return false;
    localStorage.setItem(VISIT, JSON.stringify({ ...saved, last: Date.now(), landing: "" }));
    return true;
  } catch {
    return false;
  }
}

/** Time spent reading keeps the visit alive. */
function keepVisitAlive() {
  try {
    const saved = JSON.parse(localStorage.getItem(VISIT) ?? "null") as Visit | null;
    if (saved) localStorage.setItem(VISIT, JSON.stringify({ ...saved, last: Date.now() }));
  } catch {}
}

/** A tag on the link wins over the browser's referrer. */
function source(): string {
  const tag = linkTag();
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
      // iPads identify as Macs; touch support gives them away.
      const touch = navigator.maxTouchPoints > 1;
      send({ type: "view", path, visit, explored, touch, source: visit ? source() : undefined });
    });

    function flush() {
      if (!viewed) return;
      const seconds = since ? (Date.now() - since) / 1000 : 0;
      since = 0;
      keepVisitAlive();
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
      // `auxclick` is for the middle button (open in new tab), not right-clicks.
      if (event.type === "auxclick" && event.button !== 1) return;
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
      if (action) send({ type: "action", path, action, explored: exploreByAction() });
    }

    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("scroll", onScroll, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      clearTimeout(timer);
      if (document.visibilityState === "visible") flush();
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("scroll", onScroll, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, [path]);

  return null;
}
