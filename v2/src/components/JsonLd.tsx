/** Structured data for search engines. The content is ours, not user input. */
export function JsonLd({ data }: { data: object }) {
    const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replaceAll("<", "\\u003c");
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
