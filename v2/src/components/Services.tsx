import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { services } from "@/data/portfolio";
import { messengerUrl } from "@/lib/site";

export function Services() {
    return (
        <Section id="services">
            <SectionHeader
                title="What I can build for you"
                lead="I take freelance projects. Each one below links to something similar I’ve worked on."
            />
            <ul className="border-b border-line">
                {services.map(({ need, detail, href, examples }) => (
                    <li key={need} className="service-row">
                        <h3 className="text-lg font-bold leading-snug text-foreground">
                            {href ? <Link href={href} className="service-link">{need}</Link> : need}
                        </h3>
                        <p className="text-muted">{detail}</p>
                        <p className="flex flex-wrap gap-x-5">
                            {examples.map(({ label, href }) => (
                                <Link key={label} href={href} className="editorial-link">{label}</Link>
                            ))}
                        </p>
                    </li>
                ))}
            </ul>
            <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-foreground">
                Not sure which one you need? Tell me the problem in your own words.
                <a href={messengerUrl} target="_blank" rel="noopener noreferrer" className="editorial-link">
                    Message me on Messenger <ArrowUpRight aria-hidden className="h-4 w-4" />
                </a>
            </p>
        </Section>
    );
}
