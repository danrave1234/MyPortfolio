import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProjectList } from "@/components/ProjectList";
import { projects } from "@/data/portfolio";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "Website, App and Software Projects",
    description: `${projects.length} projects by Danrave Keh, a software developer in Cebu City: websites, invoicing and payment tools, Android and Windows apps, and online marketplaces.`,
    path: "/work",
});

export default function WorkPage() {
    return (
        <div className="content-section">
            <div className="mx-auto max-w-6xl">
                <Breadcrumbs trail={[{ name: "Projects", path: "/work" }]} />
                <h1 className="text-heading mt-3 text-foreground">Websites, apps and tools I’ve worked on</h1>
                <p className="text-body mb-8 mt-4 max-w-2xl text-muted">
                    Products I built myself, for clients or with a team. Open one to see what it does, what I worked on and how it’s built.
                </p>
                <h2 className="sr-only">All projects</h2>
                <ProjectList atTop items={projects.map((project) => ({ project, detail: project.description }))} />
            </div>
        </div>
    );
}
