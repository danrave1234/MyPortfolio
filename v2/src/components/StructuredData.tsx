import { JsonLd } from "@/components/JsonLd";
import { contactEmail, hayahai, siteDescription, siteName, siteUrl } from "@/lib/site";

export function StructuredData() {
    const website = {
        "@type": "WebSite",
        "@id": siteUrl + "/#website",
        url: siteUrl + "/",
        name: siteName,
        alternateName: "Danrave Keh",
        description: siteDescription,
        inLanguage: "en",
        publisher: { "@id": siteUrl + "/#person" },
    };
    const profile = {
        "@type": "ProfilePage",
        "@id": siteUrl + "/#profile",
        url: siteUrl + "/",
        description: siteDescription,
        isPartOf: { "@id": siteUrl + "/#website" },
        mainEntity: {
            "@type": "Person",
            "@id": siteUrl + "/#person",
            name: siteName,
            alternateName: "Danrave Keh",
            url: siteUrl + "/",
            image: siteUrl + "/assets/danrave-headshot.webp",
            jobTitle: "Full-Stack Software Developer",
            email: contactEmail,
            address: {
                "@type": "PostalAddress",
                addressLocality: "Cebu City",
                addressCountry: "PH",
            },
            worksFor: { "@type": "Organization", ...hayahai },
            alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Cebu Institute of Technology University",
            },
            knowsAbout: [
                "Full Stack Development",
                "Next.js",
                "React",
                "TypeScript",
                "NestJS",
                "Spring Boot",
                "PostgreSQL",
                "Prisma",
                "AWS",
                "Azure",
                "Google Cloud",
                "CI/CD",
                "Git",
                "GitHub",
                "Jira",
                "ClickUp",
                "Windows Subsystem for Linux (WSL 2)",
                "Ubuntu",
                "SaaS Architecture",
                "Moodle LMS",
                "PHP",
                "PHPUnit",
                "Behat",
                "Supabase",
                "Firebase",
                "Cloudflare Workers",
                "Oracle Cloud",
                "Microsoft Power Automate",
            ],
            sameAs: [
                "https://github.com/danrave1234",
                "https://appbuildersph.com/makers/danrave-keh",
                "https://www.linkedin.com/in/danravekeh/",
            ],
        },
    };

    return <JsonLd data={{ "@graph": [website, profile] }} />;
}
