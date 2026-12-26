import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { homeSections } from "@/lib/site";
import { canRecord, canSignIn, isSignedIn, statsCookie, timeZone } from "@/lib/stats";
import { loadReport } from "@/lib/stats-report";
import { signIn, signOut } from "./actions";

export const metadata: Metadata = { title: "Visitor stats", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const ranges = [7, 30, 90];
const regions = new Intl.DisplayNames("en", { type: "region" });
const dayLabel = (day: string) => new Date(day + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const people = (count: number) => (count === 1 ? "1 visitor" : `${count} visitors`);

function duration(seconds: number) {
    if (seconds < 60) return `${seconds} s`;
    return `${Math.floor(seconds / 60)} min ${seconds % 60} s`;
}

function country(code: string) {
    try { return regions.of(code) ?? code; } catch { return code; }
}

function Panel({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
    return (
        <section className="min-w-0 border-t border-line-strong pt-4">
            <h2 className="text-lg font-bold">{title}</h2>
            {note && <p className="mt-0.5 text-sm text-muted">{note}</p>}
            <div className="mt-4">{children}</div>
        </section>
    );
}

/** Names with a bar for the share of visitors. The value is printed, so the bar is decoration for screen readers. */
function Bars({ rows, total }: { rows: { name: string; visitors: number; extra?: string }[]; total: number }) {
    if (rows.length === 0) return <p className="text-sm text-muted">Nothing yet.</p>;
    return (
        <ul className="space-y-3">
            {rows.map(({ name, visitors, extra }) => {
                const share = total ? Math.min(100, Math.round((visitors / total) * 100)) : 0;
                return (
                    <li key={name}>
                        <div className="flex items-baseline justify-between gap-4 text-sm">
                            <span className="min-w-0 font-medium">{name}</span>
                            <span className="shrink-0 text-muted">{visitors} ({share}%){extra && `, ${extra}`}</span>
                        </div>
                        <div aria-hidden className="mt-1 bg-surface-hi"><div className="stats-bar" style={{ width: `${share}%` }} /></div>
                    </li>
                );
            })}
        </ul>
    );
}

function Frame({ children }: { children: ReactNode }) {
    return <div className="content-section"><div className="mx-auto w-full max-w-6xl">{children}</div></div>;
}

export default async function StatsPage({ searchParams }: { searchParams: Promise<{ days?: string; wrong?: string }> }) {
    const { days: chosen, wrong } = await searchParams;

    if (!isSignedIn((await cookies()).get(statsCookie)?.value)) {
        return (
            <Frame>
                <h1 className="text-heading">Visitor stats</h1>
                {canSignIn ? (
                    <form action={signIn} className="mt-6 max-w-sm">
                        <label className="block font-semibold" htmlFor="password">Password</label>
                        <input id="password" name="password" type="password" autoComplete="current-password" required aria-describedby={wrong ? "wrong" : undefined}
                            className="mt-2 block h-11 w-full border border-dim bg-white px-3" />
                        {wrong && <p id="wrong" role="alert" className="mt-2 text-sm font-semibold">That password is not right. Try again.</p>}
                        <button type="submit" className="mt-4 h-11 bg-accent-ink px-5 font-bold text-white">Sign in</button>
                    </form>
                ) : <p className="mt-4 text-muted">Set STATS_PASSWORD (at least 12 characters) in Vercel and redeploy to open this page.</p>}
            </Frame>
        );
    }

    if (!canRecord) {
        return <Frame><h1 className="text-heading">Visitor stats</h1><p className="mt-4 text-muted">Set DATABASE_URL in Vercel and redeploy to start recording visits.</p></Frame>;
    }

    const days = ranges.includes(Number(chosen)) ? Number(chosen) : 30;
    const { totals, daily, sections, clicks, sources, devices, countries, visits } = await loadReport(days);
    const most = Math.max(1, ...daily.map(({ visitors }) => visitors));
    const share = (count: number) => (totals.visitors ? `${Math.round((count / totals.visitors) * 100)}% of visitors` : "No visitors yet");
    const sectionName = (id: string) => homeSections.find((section) => section.id === id)?.name ?? id;

    return (
        <Frame>
            <div className="flex flex-wrap items-end justify-between gap-4">
                <h1 className="text-heading">Visitor stats</h1>
                <div className="flex flex-wrap items-center gap-x-5">
                    <nav aria-label="Time range" className="flex gap-4">
                        {ranges.map((range) => (
                            <Link key={range} href={`/stats?days=${range}`} aria-current={range === days ? "page" : undefined}
                                className={range === days ? "flex min-h-11 items-center font-bold" : "editorial-link"}>
                                {range} days
                            </Link>
                        ))}
                    </nav>
                    <form action={signOut}><button type="submit" className="editorial-link cursor-pointer">Sign out</button></form>
                </div>
            </div>
            <p className="mt-2 text-sm text-muted">Philippine time. Someone who comes back on another day counts again. Your own visits don’t count while you are signed in.</p>

            <dl className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
                {[
                    { label: "Visitors", value: totals.visitors, note: `Last ${days} days` },
                    { label: "Typical reading time", value: duration(totals.typical ?? 0), note: "Half stay longer, half leave sooner" },
                    { label: "Opened a project", value: totals.projects, note: share(totals.projects) },
                    { label: "Clicked a contact link or résumé", value: totals.contacts, note: share(totals.contacts) },
                ].map(({ label, value, note }) => (
                    <div key={label} className="border-t border-line-strong pt-3">
                        <dt className="text-sm text-muted">{label}</dt>
                        <dd className="mt-1 text-3xl font-bold">{value}</dd>
                        <dd className="mt-1 text-sm text-muted">{note}</dd>
                    </div>
                ))}
            </dl>

            <div className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2">
                <div className="lg:col-span-2">
                    <Panel title="Visitors per day" note={`Busiest day: ${people(Math.max(0, ...daily.map(({ visitors }) => visitors)))}`}>
                        <div className="stats-days pt-8" role="group" aria-label="Visitors per day">
                            {daily.map(({ day, visitors }) => (
                                <div key={day} className="stats-day" tabIndex={0} role="img" data-tip={`${dayLabel(day)}: ${people(visitors)}`} aria-label={`${dayLabel(day)}: ${people(visitors)}`}>
                                    <span style={{ height: `${(visitors / most) * 100}%` }} />
                                </div>
                            ))}
                        </div>
                        <div className="mt-1 flex justify-between text-sm text-muted"><span>{dayLabel(daily[0].day)}</span><span>Today</span></div>
                    </Panel>
                </div>

                <Panel title="How far people read" note="Visitors who had each home page section on screen for a second or more, and their typical time there.">
                    <Bars total={totals.readers} rows={homeSections.map(({ id, name }) => {
                        const row = sections.find((section) => section.name === id);
                        return { name, visitors: row?.visitors ?? 0, extra: row ? duration(row.typical) : undefined };
                    })} />
                </Panel>
                <Panel title="What people click" note="Visitors who clicked each link or button.">
                    <Bars total={totals.visitors} rows={[...clicks]} />
                </Panel>
                <Panel title="Where they come from"><Bars total={totals.visitors} rows={[...sources]} /></Panel>
                <div className="grid content-start gap-10 sm:grid-cols-2">
                    <Panel title="Devices"><Bars total={totals.visitors} rows={[...devices]} /></Panel>
                    <Panel title="Countries"><Bars total={totals.visitors} rows={countries.map((row) => ({ ...row, name: country(row.name) }))} /></Panel>
                </div>

                <div className="lg:col-span-2">
                    <Panel title="Latest visits" note="The 20 most recent, newest first.">
                        {visits.length === 0 ? <p className="text-sm text-muted">Nobody yet. Open the site in a private window to test it.</p> : (
                            <ul className="divide-y divide-line">
                                {visits.map((visit) => (
                                    <li key={visit.visitor} className="grid gap-x-6 gap-y-1 py-3 text-sm md:grid-cols-[13rem_minmax(0,1fr)]">
                                        <div>
                                            <p className="font-semibold">{visit.started.toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone })}</p>
                                            <p className="text-muted">{visit.device}{visit.country && `, ${country(visit.country)}`}</p>
                                            <p className="text-muted">{duration(visit.seconds)}{visit.source && `, from ${visit.source}`}</p>
                                        </div>
                                        <div className="min-w-0 space-y-1">
                                            {visit.read.length > 0 && <p>Read: {homeSections.filter(({ id }) => visit.read.includes(id)).map(({ id }) => sectionName(id)).join(", ")}</p>}
                                            {visit.pages.some((page) => page !== "/") && <p>Pages: {visit.pages.filter((page) => page !== "/").join(", ")}</p>}
                                            <p className="text-muted">{visit.clicks.length ? `Clicked: ${visit.clicks.slice(0, 12).join(", ")}` : "No clicks"}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </Panel>
                </div>
            </div>
        </Frame>
    );
}
