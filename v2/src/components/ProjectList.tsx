import Image from "next/image";
import Link from "next/link";
import { projectSlug } from "@/lib/site";
import type { Project } from "@/types";

/** Projects as rows with a picture, each linking to its own page. Set `atTop` when the first picture is visible without scrolling. */
export function ProjectList({ items, atTop = false }: { items: { project: Project; detail: string }[]; atTop?: boolean }) {
    return (
        <ul className="border-b border-line">
            {items.map(({ project, detail }, index) => (
                <li key={project.title} className="project-row">
                    <div className="project-row-image">
                        <Image
                            src={project.images[0]}
                            alt={project.imageCaptions?.[0] ?? `${project.title} preview`}
                            fill
                            loading={atTop && index === 0 ? "eager" : "lazy"}
                            sizes="(min-width: 48rem) 18rem, 100vw"
                            className="object-cover object-top"
                        />
                    </div>
                    <div>
                        <h3 className="project-row-title">
                            <Link href={`/work/${projectSlug(project.title)}`}>{project.title}</Link>
                        </h3>
                        <p className="mt-1 font-medium text-foreground">{project.subtitle}</p>
                        <p className="mt-2 max-w-2xl text-muted">{detail}</p>
                    </div>
                </li>
            ))}
        </ul>
    );
}
