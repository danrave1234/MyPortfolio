import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { ProjectDetails } from "@/components/ProjectDetails";
import { projects } from "@/data/portfolio";
import { servicePages } from "@/data/service-pages";
import { pageMetadata } from "@/lib/seo";
import { projectSlug, siteName, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return projects.map(({ title }) => ({ slug: projectSlug(title) }));
}

function getProject(slug: string) {
    return projects.find(({ title }) => projectSlug(title) === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const project = getProject(slug);
    return pageMetadata({
        title: `${project.title} — ${project.subtitle}`,
        description: project.description,
        path: `/work/${slug}`,
        type: "article",
        image: { url: project.images[0], alt: project.imageCaptions?.[0] ?? project.subtitle },
    });
}

export default async function ProjectPage({ params }: Props) {
    const { slug } = await params;
    const project = getProject(slug);
    const url = `${siteUrl}/work/${slug}`;
    const caseStudy = {
        "@type": "Article",
        mainEntityOfPage: url,
        headline: `${project.title} — ${project.subtitle}`,
        description: project.description,
        image: project.images.map((image) => siteUrl + image),
        author: { "@type": "Person", "@id": siteUrl + "/#person", name: siteName, url: siteUrl + "/" },
    };
    const related = projects.find(({ title }) => title === project.relatedProject);
    const service = servicePages.find(({ work }) => work.some((item) => item.project === project.title));
    return (
        <article className="content-section mx-auto max-w-6xl">
            <JsonLd data={caseStudy} />
            <Breadcrumbs trail={[{ name: "Projects", path: "/work" }, { name: project.title, path: `/work/${slug}` }]} />
            <ProjectDetails project={project} standalone />
            <aside className="mt-4 flex flex-wrap gap-x-12 gap-y-3 border-t border-line pt-4" aria-label="Related pages">
                {related && (
                    <div>
                        <p className="editorial-meta">Related project</p>
                        <Link href={`/work/${projectSlug(related.title)}`} className="editorial-link">
                            {related.title} · {related.subtitle}
                        </Link>
                    </div>
                )}
                {service && (
                    <div>
                        <p className="editorial-meta">Need something like this?</p>
                        <Link href={`/services/${service.slug}`} className="editorial-link">{service.heading}</Link>
                    </div>
                )}
            </aside>
        </article>
    );
}
