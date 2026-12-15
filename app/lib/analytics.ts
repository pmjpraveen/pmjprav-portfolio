import { getRealProjects } from "../content/projects";

/**
 * Cookieless visit counts in Upstash Redis (REST, so no dependency). Only
 * daily totals are kept: no IP, no cookie, nothing that identifies a person.
 */
const URL_ = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const KEEP_SECONDS = 400 * 24 * 60 * 60;

export const hasStore = Boolean(URL_ && TOKEN);
export const ACTIONS = { booking: "Book an intro call", resume: "Résumé opened", email: "Email clicked or copied", outbound: "Other links out" } as const;

const PAGE_NAMES: Record<string, string> = {
  "/": "Home",
  "/work": "Work",
  "/about": "About",
  "/contact": "Contact",
  "/side-projects": "Side projects",
  "/experiments": "Experiments",
  ...Object.fromEntries(getRealProjects().map((p) => [`/work/${p.slug}`, p.title])),
};

export const isTrackedPath = (path: string) => Object.hasOwn(PAGE_NAMES, path);

type Command = (string | number)[];

async function pipeline(commands: Command[]): Promise<unknown[]> {
  const response = await fetch(`${URL_}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify(commands),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Analytics store answered ${response.status}`);
  const replies = (await response.json()) as { result?: unknown; error?: string }[];
  return replies.map((reply) => {
    if (reply.error) throw new Error(reply.error);
    return reply.result;
  });
}

/** YYYY-MM-DD in India time, `back` days before today. */
function day(back = 0): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(Date.now() - back * 86_400_000);
}

export type Hit = { fields: [string, number][]; visitor?: string };

export async function record({ fields, visitor }: Hit) {
  const date = day();
  const commands: Command[] = fields.map(([field, by]) => ["HINCRBY", `a:d:${date}`, field, by]);
  commands.push(["EXPIRE", `a:d:${date}`, KEEP_SECONDS]);
  if (visitor) {
    // Hashed with the date and a secret, so it can't be linked across days.
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${date}|${TOKEN}|${visitor}`));
    commands.push(["PFADD", `a:u:${date}`, Buffer.from(bytes).toString("base64")]);
    commands.push(["EXPIRE", `a:u:${date}`, KEEP_SECONDS]);
  }
  await pipeline(commands);
}

type Row = { label: string; count: number };

/** Totals for the last `days` days, plus the visitor count for the days before. */
export async function getReport(days: number) {
  const dates = Array.from({ length: days * 2 }, (_, i) => day(i));
  const replies = await pipeline([
    ...dates.map((d): Command => ["PFCOUNT", `a:u:${d}`]),
    ...dates.slice(0, days).map((d): Command => ["HGETALL", `a:d:${d}`]),
  ]);
  const visitors = replies.slice(0, dates.length).map(Number);

  const totals = new Map<string, number>();
  const daily = dates.slice(0, days).map((date, i) => {
    const flat = (replies[dates.length + i] ?? []) as string[];
    let views = 0;
    for (let j = 0; j < flat.length; j += 2) {
      const value = Number(flat[j + 1]);
      totals.set(flat[j], (totals.get(flat[j]) ?? 0) + value);
      if (flat[j] === "views") views = value;
    }
    return { date, views, visitors: visitors[i] };
  });

  const group = (prefix: string): Row[] =>
    [...totals]
      .filter(([key]) => key.startsWith(prefix))
      .map(([key, count]) => ({ label: key.slice(prefix.length), count }))
      .sort((a, b) => b.count - a.count);

  const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

  // Counted apart from `visits`, which also holds visits from before this metric.
  const landed = totals.get("landed") ?? 0;

  return {
    bounceRate: landed ? Math.max(0, 1 - (totals.get("explored") ?? 0) / landed) : null,
    daily: daily.reverse(),
    visitors: sum(visitors.slice(0, days)),
    previousVisitors: sum(visitors.slice(days)),
    visits: totals.get("visits") ?? 0,
    views: totals.get("views") ?? 0,
    seconds: sum(group("t:").map((r) => r.count)),
    pages: group("p:").map(({ label: path, count }) => ({
      path,
      name: PAGE_NAMES[path] ?? path,
      views: count,
      seconds: Math.round((totals.get(`t:${path}`) ?? 0) / count),
      finished: path.startsWith("/work/") ? Math.min(1, (totals.get(`done:${path}`) ?? 0) / count) : null,
    })),
    sources: group("r:"),
    countries: group("c:"),
    devices: group("dev:"),
    actions: Object.entries(ACTIONS).map(([key, label]) => ({ label, count: totals.get(`e:${key}`) ?? 0 })),
  };
}
