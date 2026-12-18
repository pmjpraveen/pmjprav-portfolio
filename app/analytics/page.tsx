import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { BackLink } from "./BackLink";
import { IgnoreThisBrowser } from "../components/analytics/IgnoreThisBrowser";
import { Container } from "../components/container";
import { getReport, hasStore } from "../lib/analytics";
import { isSignedIn } from "./auth";
import { PasswordModal } from "./PasswordModal";

export const metadata: Metadata = { title: "Analytics", robots: { index: false, follow: false } };

const RANGES = [7, 30, 90];
const number = new Intl.NumberFormat("en-IN");
const countries = new Intl.DisplayNames(["en"], { type: "region" });

const duration = (s: number) => (s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`);
const shortDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="min-w-0">
      <h2 className="text-meta font-medium tracking-normal text-smoke">{title}</h2>
      {note ? <p className="mt-1 text-meta text-smoke">{note}</p> : null}
      <div className="mt-3">{children}</div>
    </section>
  );
}

function List({ title, rows, note }: { title: string; note?: string; rows: { label: string; count: number }[] }) {
  return (
    <Section title={title} note={note}>
      {rows.length ? (
        <ul className="border-b border-stone">
          {rows.slice(0, 10).map((row) => (
            <li key={row.label} className="flex justify-between gap-4 border-t border-stone py-2.5 text-body-sm">
              <span className="min-w-0 truncate">{row.label}</span>
              <span className="text-smoke tabular-nums">{number.format(row.count)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="border-y border-stone py-2.5 text-body-sm text-smoke">Nothing yet.</p>
      )}
    </Section>
  );
}

export default async function AnalyticsPage({ searchParams }: { searchParams: Promise<{ days?: string; error?: string }> }) {
  const params = await searchParams;
  // Checked before any data is read.
  if (!(await isSignedIn())) return <PasswordModal failed={Boolean(params.error)} />;

  const requested = Number(params.days);
  const days = RANGES.includes(requested) ? requested : 30;

  let report: Awaited<ReturnType<typeof getReport>> | null = null;
  let problem = "";
  if (!hasStore) {
    problem =
      "No data store is connected yet. In Vercel, open Storage, add Upstash Redis to this project, then redeploy.";
  } else {
    report = await getReport(days).catch((error) => {
      console.error(error);
      problem = "The data store could not be reached. Try again in a minute.";
      return null;
    });
  }

  return (
    <Container as="main" className="flex max-w-[60rem] flex-col gap-12 py-16">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <BackLink>Portfolio</BackLink>
          <h1 className="mt-4 text-heading">Are people looking?</h1>
        </div>
        <nav aria-label="Date range" className="flex gap-2">
          {RANGES.map((range) => (
            <Link
              key={range}
              href={`/analytics?days=${range}`}
              aria-current={range === days ? "page" : undefined}
              className={`rounded-full px-3 py-1.5 text-body-sm ${range === days ? "bg-ink text-eggshell" : "bg-warm-taupe text-smoke hover:text-ink"}`}
            >
              {range} days
            </Link>
          ))}
        </nav>
      </header>

      <IgnoreThisBrowser />

      {report ? <Report report={report} days={days} /> : <p className="border-y border-stone py-6">{problem}</p>}
    </Container>
  );
}

function Report({ report, days }: { report: Awaited<ReturnType<typeof getReport>>; days: number }) {
  const { bounceRate, visitors, previousVisitors, visits, views, seconds, daily, pages } = report;
  const peak = Math.max(1, ...daily.map((d) => d.visitors));
  const change = previousVisitors ? Math.round(((visitors - previousVisitors) / previousVisitors) * 100) : null;
  const caseStudyViews = pages.filter((p) => p.finished !== null).reduce((sum, p) => sum + p.views, 0);

  const answer = visitors
    ? `Yes. ${number.format(visitors)} ${visitors === 1 ? "visitor" : "visitors"} in the last ${days} days` +
      (change === null ? "." : `, ${change >= 0 ? "up" : "down"} ${Math.abs(change)}% on the ${days} days before.`)
    : `Not yet. No visitors in the last ${days} days.`;

  const stats = [
    ["Visitors", number.format(visitors)],
    ["Visits", number.format(visits)],
    ["Page views", number.format(views)],
    ["Bounce rate", bounceRate === null ? "–" : `${Math.round(bounceRate * 100)}%`],
    ["Pages per visit", visits ? (views / visits).toFixed(1) : "0"],
    ["Time per page", duration(views ? Math.round(seconds / views) : 0)],
    ["Case study views", number.format(caseStudyViews)],
    ["Read to the end", caseStudyViews ? `${Math.round((pages.reduce((sum, p) => sum + (p.finished ?? 0) * p.views, 0) / caseStudyViews) * 100)}%` : "–"],
  ];

  return (
    <>
      <div>
        <p className="text-body-lg">{answer}</p>
        <dl className="mt-6 grid grid-cols-2 gap-x-6 sm:grid-cols-4">
          {stats.map(([label, value]) => (
            <div key={label} className="border-t border-stone py-4">
              <dt className="text-meta text-smoke">{label}</dt>
              <dd className="mt-1 text-section">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Section title="Visitors per day" note={`Busiest day: ${number.format(Math.max(...daily.map((d) => d.visitors)))}. Hover a bar for its numbers.`}>
        <div className="flex h-40 items-end gap-0.5 border-b border-stone">
          {daily.map((d) => {
            const label = `${shortDate(d.date)}: ${d.visitors} visitors, ${d.views} views`;
            return (
              <div key={d.date} title={label} className="group flex h-full min-w-0 flex-1 items-end justify-center hover:bg-warm-taupe">
                <div
                  className="w-full max-w-6 rounded-t-[4px] bg-ink group-hover:bg-graphite"
                  style={{ height: `${(d.visitors / peak) * 100}%` }}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-2 flex justify-between text-meta text-smoke">
          <span>{shortDate(daily[0].date)}</span>
          <span>Today</span>
        </div>
        <details className="mt-3 text-body-sm">
          <summary className="cursor-pointer text-smoke">Show as table</summary>
          <table className="mt-2 w-full text-left tabular-nums">
            <thead><tr><th>Date</th><th>Visitors</th><th>Views</th></tr></thead>
            <tbody>
              {[...daily].reverse().map((d) => (
                <tr key={d.date} className="border-t border-stone">
                  <td>{shortDate(d.date)}</td><td>{d.visitors}</td><td>{d.views}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </Section>

      <Section title="What they look at" note="“Read to the end” is the share of case study views scrolled past 90%.">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-body-sm">
            <thead className="text-meta text-smoke">
              <tr>
                <th className="py-2 pr-4 font-normal">Page</th>
                <th className="py-2 pr-4 text-right font-normal">Views</th>
                <th className="py-2 pr-4 text-right font-normal">Avg. time</th>
                <th className="py-2 text-right font-normal">Read to the end</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {pages.map((page) => (
                <tr key={page.path} className="border-t border-stone">
                  <td className="py-2.5 pr-4">{page.name}</td>
                  <td className="py-2.5 pr-4 text-right">{number.format(page.views)}</td>
                  <td className="py-2.5 pr-4 text-right">{duration(page.seconds)}</td>
                  <td className="py-2.5 text-right">{page.finished === null ? "–" : `${Math.round(page.finished * 100)}%`}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {pages.length ? null : <p className="border-t border-stone py-2.5 text-body-sm text-smoke">Nothing yet.</p>}
        </div>
      </Section>

      <div className="grid gap-12 sm:grid-cols-2">
        <List title="Where they come from" note="Add ?ref=linkedin to a link you share to name it here." rows={report.sources} />
        <List title="What they did" note="Clicks, the signals of real interest." rows={report.actions} />
        <List title="Countries" rows={report.countries.map((c) => ({ ...c, label: countries.of(c.label) ?? c.label }))} />
        <List title="Devices" rows={report.devices} />
      </div>

      <p className="text-meta text-smoke">
        Bounce rate is the share of visits that saw one page and did nothing else: no other page, and no click on the résumé, email, booking or an outside link. No cookies and no personal data. A visitor is counted once per day, so someone who returns on another day counts
        again. Days are India time.
      </p>
    </>
  );
}
