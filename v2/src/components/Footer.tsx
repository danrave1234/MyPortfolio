import { canRecord } from "@/lib/stats";

export function Footer() {
    return (
        <footer className="site-footer">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 text-sm text-muted">
                <span>© {new Date().getFullYear()} Danrave C. Keh</span>
                {canRecord && <span>This site counts visits and clicks without cookies.</span>}
                <a href="#top" className="editorial-link">Back to top</a>
            </div>
        </footer>
    );
}
