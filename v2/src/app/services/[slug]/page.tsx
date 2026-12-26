import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { ProjectList } from "@/components/ProjectList";
import { projects, testimonials } from "@/data/portfolio";
import { servicePages } from "@/data/service-pages";
import { pageMetadata } from "@/lib/seo";
import { contactEmail, messengerUrl, siteName, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return servicePages.map(({ slug }) => ({ slug }));
}

async function getPage(params: Props["params"]) {
    const { slug } = await params;
    return servicePages.find((page) => page.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug, title, description } = await getPage(params);
    return pageMetadata({ title, description, path: `/services/${slug}` });
}

export default async function ServicePage({ params }: Props) {
    const page = await getPage(params);
    const path = `/services/${page.slug}`;
    const testimonial = testimonials.find(({ name }) => name === page.testimonial);
    const work = page.work.flatMap(({ project: title, detail }) => {
        const project = projects.find((item) => item.title === title);
        return project ? [{ project, detail }] : [];
    });

    return (
        <div className="content-section">
            <div className="mx-auto max-w-6xl">
                <Breadcrumbs trail={[{ name: page.label, path }]} />
                <JsonLd data={{
                    "@type": "Service",
                    name: page.heading,
                    description: page.description,
                    url: siteUrl + path,
                    areaServed: { "@type": "Country", name: "Philippines" },
                    provider: { "@type": "Person", "@id": siteUrl + "/#person", name: siteName, url: siteUrl + "/" },
                }} />
                <h1 className="text-heading mt-3 max-w-4xl text-foreground">{page.heading}</h1>
                <p className="role-summary mt-5 text-foreground">{page.intro}</p>

                <section className="service-section">
                    <h2 className="service-heading">What I can include</h2>
                    <ul className="role-outcomes">
                        {page.features.map(({ title, detail }) => (
                            <li key={title}>
                                <h3 className="font-bold text-foreground">{title}</h3>
                                <p className="mt-1 text-muted">{detail}</p>
                            </li>
                        ))}
                    </ul>
                    {page.note && <p className="mt-6 max-w-3xl border-l-2 border-accent pl-4 text-sm text-muted">{page.note}</p>}
                </section>

                <section className="service-section">
                    <h2 className="service-heading mb-5">Similar projects I’ve worked on</h2>
                    <ProjectList items={work} />
                    {testimonial && (
                        <figure className="mt-8 max-w-3xl">
                            <blockquote className="role-summary text-foreground">“{testimonial.quote}”</blockquote>
                            <figcaption className="mt-3 text-sm text-muted">
                                {testimonial.name}, {testimonial.role}{testimonial.company && ` of ${testimonial.company}`}
                            </figcaption>
                        </figure>
                    )}
                </section>

                <section className="service-section">
                    <h2 className="service-heading">What to tell me first</h2>
                    <p className="mt-3 text-muted">You don’t need technical words. This is what helps me most:</p>
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-foreground">
                        {page.questions.map((question) => <li key={question}>{question}</li>)}
                    </ul>
                    <p className="mt-4 flex flex-wrap gap-x-6">
                        <a href={`mailto:${contactEmail}?subject=${encodeURIComponent(page.label)}`} className="editorial-link">
                            Email {contactEmail} <ArrowUpRight aria-hidden className="h-4 w-4" />
                        </a>
                        <a href={messengerUrl} target="_blank" rel="noopener noreferrer" className="editorial-link">
                            Message me on Messenger <ArrowUpRight aria-hidden className="h-4 w-4" />
                        </a>
                    </p>
                </section>
            </div>
        </div>
    );
}
