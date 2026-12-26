export interface Project {
    title: string;
    logo?: string;
    relatedProject: string;
    subtitle: string;
    /** Active period, e.g. "2026 — Present". Shown on the card. */
    period?: string;
    /** One verifiable outcome. Leave unset rather than inventing a metric. */
    impact?: string;
    description: string;
    repository?: string;
    listing?: string;
    imageCaptions?: string[];
    category: string;
    keyFeatures: string[];
    tech: string[];
    responsibilities?: string[];
    link: string | null;
    images: string[];
    problemSolved?: string;
    architecture?: {
        title: string;
        description: string;
        components: {
            name: string;
            type: string;
            details: string;
        }[];
        flow: string;
    };
}

import { IconType } from "react-icons";

export interface Achievement {
    title: string;
    description: string;
    link?: string;
    images: string[];
    type: "hackathon" | "media" | "academic" | "other";
    icon: IconType;
    badge: string;
    isChampion?: boolean;
}

export interface Capability {
    id?: string;
    title: string;
    description: string;
    tools: { name: string; image: string }[];
}

export interface Testimonial {
    name: string;
    role: string;
    company?: string;
    quote: string;
    relationship?: string;
}

export interface ProofLink {
    label: string;
    href: string;
}

export interface ExperienceRole {
    title: string;
    company: string;
    companyUrl?: string;
    period: string;
    /** Work arrangement or an earlier title at the same company. */
    notes?: string[];
    /** Who uses the product and what I do on it, for readers who don't code. */
    summary: string;
    proof?: ProofLink;
    /** One change shown as two screenshots of the same screen. */
    comparison?: {
        title: string;
        detail: string;
        before: { image: string; alt: string; caption: string };
        after: { image: string; alt: string; caption: string };
        width: number;
        height: number;
        proof: ProofLink;
    };
    outcomes: { title: string; detail: string; proof?: ProofLink }[];
    technical: string[];
    tech: string[];
}

export interface Service {
    need: string;
    detail: string;
    /** The page that describes this service, when there is one. */
    href?: string;
    examples: ProofLink[];
}

export interface ServicePage {
    slug: string;
    /** Short name for breadcrumbs and links. */
    label: string;
    title: string;
    description: string;
    heading: string;
    intro: string;
    /** Only things that exist in the projects listed under `work`. */
    features: { title: string; detail: string }[];
    note?: string;
    work: { project: string; detail: string }[];
    /** Name of the person in `testimonials` to quote. */
    testimonial?: string;
    questions: string[];
}

export interface Certification {
    name: string;
    issuer?: string;
    date: string;
}
