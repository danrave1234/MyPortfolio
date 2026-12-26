import type { Metadata } from "next";
import { siteName } from "@/lib/site";

const longestTitle = 65;

export const shareImage = {
    url: "/assets/og-image.png",
    width: 1200,
    height: 630,
    alt: `${siteName}, full-stack and cloud developer in Cebu City, Philippines`,
};

/** Search results cut long titles off, so the name is added only where it fits. */
function withName(title: string) {
    const full = `${title} | Danrave Keh`;
    return full.length <= longestTitle ? full : title;
}

export function pageMetadata({ title: text, description, path, type = "website", image }: {
    title: string;
    description: string;
    path: string;
    type?: "website" | "article";
    image?: { url: string; alt: string };
}): Metadata {
    const title = withName(text);
    const images = [image ?? shareImage];
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: { type, url: path, title, description, images, siteName, locale: "en_PH" },
        twitter: { card: "summary_large_image", title, description, images },
    };
}
