"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

export function AdaptiveDetails({ label, note, children, heading = false, initiallyOpen = false, wideOpen = true, anchorId }: {
    label: string;
    /** Shown next to the label while closed, so readers know what is inside. */
    note?: string;
    children: ReactNode;
    heading?: boolean;
    initiallyOpen?: boolean;
    /** Open by default on wide screens. */
    wideOpen?: boolean;
    anchorId?: string;
}) {
    const ref = useRef<HTMLDetailsElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const wide = window.matchMedia("(min-width: 48rem) and (min-height: 32rem)");
        const targeted = () => Boolean(anchorId && location.hash === "#" + anchorId);
        const setDefault = () => { el.open = (wideOpen && wide.matches) || initiallyOpen || targeted(); };
        const reveal = () => { if (targeted()) el.open = true; };
        setDefault();
        // Only the wide-screen default depends on the width. Without it, a resize
        // must not close what the reader opened.
        if (wideOpen) wide.addEventListener("change", setDefault);
        window.addEventListener("hashchange", reveal);
        return () => {
            wide.removeEventListener("change", setDefault);
            window.removeEventListener("hashchange", reveal);
        };
    }, [anchorId, initiallyOpen, wideOpen]);

    const Label = heading ? "h3" : "span";
    return (
        <details ref={ref} open={initiallyOpen} className="adaptive-details">
            <summary>
                <span className="disclosure-row">
                    <Label className="disclosure-label">{label}</Label>
                    {note && <span className="disclosure-note">{note}</span>}
                    <ChevronDown aria-hidden className="disclosure-chevron" />
                </span>
            </summary>
            <div className="disclosure-body">{children}</div>
        </details>
    );
}
