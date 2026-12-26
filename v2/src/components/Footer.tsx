import Link from "next/link";
import { servicePages } from "@/data/service-pages";
import { siteName } from "@/lib/site";
import { canRecord } from "@/lib/stats";

export function Footer() {
    return (
        <footer className="site-footer">
            <nav aria-label="More pages" className="mx-auto flex max-w-6xl flex-wrap gap-x-6">
                <Link href="/work" className="editorial-link">All projects</Link>
                {servicePages.map(({ slug, label }) => (
                    <Link key={slug} href={`/services/${slug}`} className="editorial-link">{label}</Link>
                ))}
            </nav>
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 text-sm text-muted">
                <span>© {new Date().getFullYear()} {siteName}</span>
                {canRecord && <span>This site counts visits and clicks without cookies.</span>}
                <a href="#top" className="editorial-link">Back to top</a>
            </div>
        </footer>
    );
}
