import { cookies } from "next/headers";
import { canRecord, database, isSignedIn, statsCookie, visitorCode } from "@/lib/stats";

const kinds = ["page", "section", "click"];
const bots = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|monitor/i;
const dailyLimit = 20_000;
const nothing = () => new Response(null, { status: 204 });

function text(value: unknown, max: number) {
    return typeof value === "string" && value.trim() ? value.trim().slice(0, max) : null;
}

function deviceType(userAgent: string) {
    if (/iPad|Tablet|Android(?!.*Mobile)/i.test(userAgent)) return "Tablet";
    return /Mobi|iPhone|Android/i.test(userAgent) ? "Phone" : "Computer";
}

export async function POST(request: Request) {
    const userAgent = request.headers.get("user-agent") ?? "";
    if (!canRecord || !userAgent || bots.test(userAgent)) return nothing();

    const origin = request.headers.get("origin");
    if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get("host")) return new Response(null, { status: 403 });
    if (isSignedIn((await cookies()).get(statsCookie)?.value)) return nothing();

    const body = await request.text();
    if (body.length > 16_000) return new Response(null, { status: 413 });
    let items: unknown;
    try { items = JSON.parse(body); } catch { return new Response(null, { status: 400 }); }
    if (!Array.isArray(items)) return new Response(null, { status: 400 });

    const visitor = visitorCode(request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "", userAgent);
    const country = text(request.headers.get("x-vercel-ip-country"), 2);
    const device = deviceType(userAgent);
    const rows = items.slice(0, 40).flatMap((item) => {
        if (typeof item !== "object" || item === null) return [];
        const { kind, path, name, seconds, target, source } = item as Record<string, unknown>;
        const cleanPath = text(path, 120);
        if (typeof kind !== "string" || !kinds.includes(kind) || !cleanPath?.startsWith("/")) return [];
        if (kind !== "page" && !text(name, 80)) return [];
        return [{
            visitor, kind, path: cleanPath, country, device,
            name: text(name, 80),
            seconds: kind === "section" && typeof seconds === "number" && seconds >= 1 ? Math.min(Math.round(seconds), 60) : null,
            target: text(target, 200),
            source: kind === "page" ? text(source, 80) : null,
        }];
    });
    if (rows.length === 0) return nothing();

    try {
        const sql = await database();
        const [{ count }] = await sql<{ count: number }[]>`select count(*)::int as count from site_events where at > now() - interval '1 day'`;
        if (count < dailyLimit) await sql`insert into site_events ${sql(rows)}`;
    } catch (error) {
        // A visit that can't be counted must not cause an error for the visitor.
        console.error("Could not record a visit:", error instanceof Error ? error.message : error);
    }
    return nothing();
}
