import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { siteUrl } from "@/lib/site";

type Crumb = { name: string; path: string };

/** Shows where a page sits in the site, to visitors and to search engines. The last item is the current page. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
    const items = [{ name: "Home", path: "/" }, ...trail];
    return (
        <nav aria-label="Breadcrumb">
            <JsonLd data={{
                "@type": "BreadcrumbList",
                itemListElement: items.map(({ name, path }, index) => ({
                    "@type": "ListItem", position: index + 1, name, item: siteUrl + path,
                })),
            }} />
            <ol className="breadcrumbs">
                {items.map(({ name, path }, index) => (
                    <li key={path}>
                        {index === items.length - 1
                            ? <span aria-current="page">{name}</span>
                            : <Link href={path} className="editorial-link">{name}</Link>}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
