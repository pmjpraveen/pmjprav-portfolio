import { ACTIONS, hasStore, isTrackedPath, record, type Hit } from "../../lib/analytics";

const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|curl|wget|python|monitor/i;

/** Receives one beacon from the Tracker. Always answers 204: nothing to tell the client. */
export async function POST(request: Request) {
  const done = new Response(null, { status: 204 });
  const agent = request.headers.get("user-agent") ?? "";
  if (!hasStore || process.env.VERCEL_ENV === "preview" || !agent || BOTS.test(agent)) return done;
  // Beacons come from this site's own pages only.
  const origin = request.headers.get("origin");
  if (!origin || URL.parse(origin)?.host !== request.headers.get("host")) return done;

  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return done;
  const { type, path, visit, explored, touch, source, action, seconds, finished } = body as Record<string, unknown>;
  if (typeof path !== "string" || !isTrackedPath(path)) return done;

  const hit: Hit = { fields: [] };
  if (type === "view") {
    hit.fields.push(["views", 1], [`p:${path}`, 1]);
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
    hit.visitor = `${ip}|${agent}`;
    if (explored === true) hit.fields.push(["explored", 1]);
    if (visit === true) {
      const from = typeof source === "string" && /^[\w.-]{1,60}$/.test(source) ? source.toLowerCase() : "direct";
      const country = request.headers.get("x-vercel-ip-country") ?? "";
      // Android tablets leave "Mobile" out of their user agent; iPads pose as Macs.
      const isTablet = /ipad|tablet/i.test(agent) || (/android/i.test(agent) && !/mobi/i.test(agent)) || (/macintosh/i.test(agent) && touch === true);
      const deviceType = isTablet ? "Tablet" : /mobi|iphone/i.test(agent) ? "Mobile" : "Desktop";
      hit.fields.push(["visits", 1], ["landed", 1], [`r:${from}`, 1], [`dev:${deviceType}`, 1]);
      if (/^[A-Z]{2}$/.test(country)) hit.fields.push([`c:${country}`, 1]);
    }
  } else if (type === "leave") {
    const spent = Math.min(Math.round(Number(seconds)) || 0, 1800);
    if (spent > 0) hit.fields.push([`t:${path}`, spent]);
    if (finished === true) hit.fields.push([`done:${path}`, 1]);
  } else if (type === "action" && typeof action === "string" && Object.hasOwn(ACTIONS, action)) {
    hit.fields.push([`e:${action}`, 1]);
    // The visit's first action counts as exploring, so it is not a bounce.
    if (explored === true) hit.fields.push(["explored", 1]);
  }

  if (hit.fields.length) await record(hit).catch((error) => console.error(error));
  return done;
}
