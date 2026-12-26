import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";
import { servicePages } from "@/data/service-pages";
import { projectSlug, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: siteUrl + "/" },
        ...servicePages.map(({ slug }) => ({ url: `${siteUrl}/services/${slug}` })),
        { url: siteUrl + "/work" },
        ...projects.map(({ title, images }) => ({
            url: `${siteUrl}/work/${projectSlug(title)}`,
            images: images.map((image) => siteUrl + image),
        })),
    ];
}
