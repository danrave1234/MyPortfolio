import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import postgres from "postgres";

const url = process.env.DATABASE_URL;
const password = process.env.STATS_PASSWORD;

export const statsCookie = "stats";
export const timeZone = "Asia/Manila";
export const canRecord = Boolean(url);
export const canSignIn = Boolean(password && password.length >= 12);

let ready: Promise<postgres.Sql> | undefined;

/** Connects once per server instance and creates the table if it is missing. */
export function database() {
    if (!url) throw new Error("DATABASE_URL is not set");
    ready ??= (async () => {
        // Connection poolers don't keep prepared statements between queries.
        const sql = postgres(url, { prepare: false, max: 3, idle_timeout: 20, connect_timeout: 10, onnotice: () => {} });
        await sql`
            create table if not exists site_events (
                id bigint generated always as identity primary key,
                at timestamptz not null default now(),
                visitor text not null,
                kind text not null,
                path text not null,
                name text,
                seconds integer,
                target text,
                source text,
                country text,
                device text not null
            )`;
        await sql`create index if not exists site_events_at on site_events (at)`;
        return sql;
    })().catch((error) => {
        ready = undefined;
        throw error;
    });
    return ready;
}

/** A code for one visitor on one day. The IP address itself is never stored. */
export function visitorCode(ip: string, userAgent: string) {
    const day = new Date().toLocaleDateString("en-CA", { timeZone });
    return createHmac("sha256", url ?? "").update(`${day}|${ip}|${userAgent}`).digest("hex").slice(0, 16);
}

function same(a: string, b: string) {
    const digest = (value: string) => createHash("sha256").update(value).digest();
    return timingSafeEqual(digest(a), digest(b));
}

export function sessionValue() {
    return createHmac("sha256", password ?? "").update("stats session").digest("hex");
}

export function isPassword(value: string) {
    return canSignIn && same(value, password ?? "");
}

export function isSignedIn(cookie: string | undefined) {
    return canSignIn && cookie !== undefined && same(cookie, sessionValue());
}
