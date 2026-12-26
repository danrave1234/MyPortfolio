"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

type Item = { kind: "page" | "section" | "click"; path: string; name?: string; seconds?: number; target?: string; source?: string };

const idleAfter = 60_000;
const sendEvery = 20_000;

function optedOut() {
    const { globalPrivacyControl } = navigator as Navigator & { globalPrivacyControl?: boolean };
    return globalPrivacyControl === true || navigator.doNotTrack === "1";
}

function findSource() {
    const utm = new URLSearchParams(location.search).get("utm_source");
    if (utm) return utm;
    try {
        const { hostname } = new URL(document.referrer);
        return hostname === location.hostname ? undefined : hostname.replace(/^www\./, "");
    } catch {
        return undefined;
    }
}

/** Sends pages opened, seconds per section and clicks to /api/visit. No cookies or stored IDs. */
export function VisitRecorder() {
    const path = usePathname();

    useEffect(() => {
        if (path.startsWith("/stats") || optedOut()) return;

        let queue: Item[] = [{ kind: "page", path, source: findSource() }];
        const seconds = new Map<string, number>();
        const inView = new Set<string>();
        let lastActive = Date.now();

        // The section crossing the middle of the screen is the one being read.
        const observer = new IntersectionObserver((entries) => {
            for (const { target, isIntersecting } of entries) {
                const name = target.id === "main" ? "page" : target.id;
                if (isIntersecting) inView.add(name);
                else inView.delete(name);
            }
        }, { rootMargin: "-50% 0px -49% 0px" });
        const sections = document.querySelectorAll("main section[id]");
        (sections.length ? sections : document.querySelectorAll("#main")).forEach((section) => observer.observe(section));

        function send() {
            for (const [name, value] of seconds) queue.push({ kind: "section", path, name, seconds: value });
            seconds.clear();
            if (queue.length) navigator.sendBeacon("/api/visit", JSON.stringify(queue.slice(0, 40)));
            queue = [];
        }

        const clock = setInterval(() => {
            if (document.visibilityState !== "visible" || Date.now() - lastActive > idleAfter) return;
            for (const name of inView) seconds.set(name, (seconds.get(name) ?? 0) + 1);
        }, 1000);
        const sender = setInterval(send, sendEvery);

        const active = () => { lastActive = Date.now(); };
        const click = (event: MouseEvent) => {
            const element = event.target instanceof Element ? event.target.closest("a, button, summary") : null;
            if (!element) return;
            const label = element.getAttribute("aria-label") ?? element.querySelector("h3, .disclosure-label")?.textContent ?? element.textContent;
            const name = label?.replace(/\s+/g, " ").trim().slice(0, 80);
            if (name) queue.push({ kind: "click", path, name, target: element instanceof HTMLAnchorElement ? element.href.split("?")[0].slice(0, 200) : undefined });
        };
        const hidden = () => { if (document.visibilityState === "hidden") send(); };
        const activity = ["pointermove", "pointerdown", "keydown", "scroll", "touchstart"];

        activity.forEach((type) => window.addEventListener(type, active, { passive: true }));
        document.addEventListener("click", click, true);
        document.addEventListener("visibilitychange", hidden);
        window.addEventListener("pagehide", send);
        return () => {
            send();
            observer.disconnect();
            clearInterval(clock);
            clearInterval(sender);
            activity.forEach((type) => window.removeEventListener(type, active));
            document.removeEventListener("click", click, true);
            document.removeEventListener("visibilitychange", hidden);
            window.removeEventListener("pagehide", send);
        };
    }, [path]);

    return null;
}
