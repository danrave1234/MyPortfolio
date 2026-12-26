import { database, timeZone } from "@/lib/stats";

export interface Visit {
    visitor: string;
    started: Date;
    source: string | null;
    country: string | null;
    device: string;
    seconds: number;
    pages: string[];
    read: string[];
    clicks: string[];
}

/** Everything /stats shows for the last `days` days, today included. */
export async function loadReport(days: number) {
    const sql = await database();
    await sql`delete from site_events where at < now() - interval '1 year'`;
    const since = sql`at >= (date_trunc('day', now() at time zone ${timeZone}) - ${days - 1} * interval '1 day') at time zone ${timeZone}`;
    const contact = sql`kind = 'click' and (target like 'mailto:%' or target like '%m.me/%' or target like '%linkedin.com/%' or target like '%facebook.com/%' or target like '%resume.pdf')`;

    const [[totals], daily, sections, clicks, sources, devices, countries, visits] = await Promise.all([
        sql<{ visitors: number; readers: number; projects: number; contacts: number; typical: number | null }[]>`
            select count(distinct visitor)::int as visitors,
                count(distinct visitor) filter (where path = '/')::int as readers,
                count(distinct visitor) filter (where path like '/work/%' or (kind = 'click' and target like '%/work/%'))::int as projects,
                count(distinct visitor) filter (where ${contact})::int as contacts,
                (select percentile_cont(0.5) within group (order by total)::int from (
                    select coalesce(sum(seconds), 0) as total from site_events where ${since} group by visitor) t) as typical
            from site_events where ${since}`,
        sql<{ day: string; visitors: number }[]>`
            select to_char(d, 'YYYY-MM-DD') as day, count(distinct e.visitor)::int as visitors
            from generate_series(date_trunc('day', now() at time zone ${timeZone}) - ${days - 1} * interval '1 day', date_trunc('day', now() at time zone ${timeZone}), interval '1 day') d
            left join site_events e on date_trunc('day', e.at at time zone ${timeZone}) = d
            group by d order by d`,
        sql<{ name: string; visitors: number; typical: number }[]>`
            select name, count(*)::int as visitors, percentile_cont(0.5) within group (order by total)::int as typical
            from (select name, visitor, sum(seconds) as total from site_events
                where ${since} and kind = 'section' and path = '/' group by name, visitor) t
            group by name`,
        sql<{ name: string; visitors: number }[]>`
            select name, count(distinct visitor)::int as visitors from site_events
            where ${since} and kind = 'click' group by name order by visitors desc, name limit 12`,
        sql<{ name: string; visitors: number }[]>`
            select coalesce(source, 'Typed in or unknown') as name, count(*)::int as visitors
            from (select visitor, max(source) as source from site_events where ${since} and kind = 'page' group by visitor) t
            group by 1 order by visitors desc, name limit 8`,
        sql<{ name: string; visitors: number }[]>`
            select device as name, count(distinct visitor)::int as visitors from site_events where ${since} group by device order by visitors desc`,
        sql<{ name: string; visitors: number }[]>`
            select coalesce(country, 'Unknown') as name, count(distinct visitor)::int as visitors from site_events where ${since} group by 1 order by visitors desc, name limit 8`,
        sql<Visit[]>`
            select visitor, min(at) as started, max(source) as source, max(country) as country, max(device) as device,
                coalesce(sum(seconds), 0)::int as seconds,
                coalesce(array_agg(distinct path) filter (where kind = 'page'), '{}') as pages,
                coalesce(array_agg(distinct name) filter (where kind = 'section' and path = '/'), '{}') as read,
                coalesce(array_agg(name order by at, id) filter (where kind = 'click'), '{}') as clicks
            from site_events where ${since} group by visitor order by started desc limit 20`,
    ]);
    return { totals, daily, sections, clicks, sources, devices, countries, visits };
}
