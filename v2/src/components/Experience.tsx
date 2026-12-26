import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Section, SectionHeader } from "@/components/ui/Section";
import { AdaptiveDetails } from "@/components/ui/AdaptiveDetails";
import { experience } from "@/data/portfolio";
import type { ExperienceRole, ProofLink } from "@/types";

function Proof({ label, href, context }: ProofLink & { context?: string }) {
    const external = href.startsWith("http");
    return (
        <a href={href} className="editorial-link" {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
            <span>{label}{context && <span className="sr-only">: {context}</span>}</span>
            {external && <ArrowUpRight aria-hidden className="h-4 w-4 shrink-0" />}
        </a>
    );
}

function Comparison({ comparison }: { comparison: NonNullable<ExperienceRole["comparison"]> }) {
    const { title, detail, before, after, width, height, proof } = comparison;
    return (
        <div className="role-comparison">
            <h4 className="text-lg font-bold text-foreground">{title}</h4>
            <p className="mt-1 max-w-[65ch] text-muted">{detail}</p>
            <div className="mt-4 grid gap-4">
                {[before, after].map(({ image, alt, caption }) => (
                    <figure key={image}>
                        <Image src={image} alt={alt} width={width} height={height} unoptimized className="comparison-image" />
                        <figcaption className="mt-1.5 text-sm font-semibold text-foreground">{caption}</figcaption>
                    </figure>
                ))}
            </div>
            <Proof {...proof} context={title} />
        </div>
    );
}

function Outcomes({ outcomes }: { outcomes: ExperienceRole["outcomes"] }) {
    return (
        <ul className="role-outcomes">
            {outcomes.map(({ title, detail, proof }) => (
                <li key={title}>
                    <h4 className="font-bold text-foreground">{title}</h4>
                    <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{detail}</p>
                    {proof && <Proof {...proof} context={title} />}
                </li>
            ))}
        </ul>
    );
}

export function Experience() {
    return (
        <Section id="experience">
            <SectionHeader
                title="What I do at work"
                lead="My jobs, and what changed for the people who use the software. Open the technical details if you write code."
            />

            <ol>
                {experience.map((role) => (
                    <li key={`${role.company}-${role.title}`} className="role-entry">
                        <div className="role-heading">
                            <h3 className="role-company">
                                {role.companyUrl ? <a href={role.companyUrl}>{role.company}</a> : role.company}
                            </h3>
                            <p className="mt-2 font-semibold text-foreground">{role.title}</p>
                            <p className="text-sm text-muted">{role.period}</p>
                            {role.notes?.map((note) => <p key={note} className="text-sm text-muted">{note}</p>)}
                        </div>

                        <div className="min-w-0">
                            <p className="role-summary">{role.summary}</p>
                            {role.proof && <Proof {...role.proof} />}
                            {role.comparison && <Comparison comparison={role.comparison} />}

                            {role.comparison ? (
                                <div className="mt-3">
                                    <AdaptiveDetails label={`${role.outcomes.length} more changes`}>
                                        <Outcomes outcomes={role.outcomes} />
                                    </AdaptiveDetails>
                                </div>
                            ) : <Outcomes outcomes={role.outcomes} />}

                            <div className="mt-4 border-t border-line">
                                <AdaptiveDetails label="Technical details" note={role.tech.join(", ")} wideOpen={false}>
                                    <ul className="max-w-[70ch] list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
                                        {role.technical.map((item) => <li key={item}>{item}</li>)}
                                    </ul>
                                </AdaptiveDetails>
                            </div>
                        </div>
                    </li>
                ))}
            </ol>
        </Section>
    );
}
