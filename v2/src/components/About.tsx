import { Section, SectionHeader } from "@/components/ui/Section";
import { testimonials } from "@/data/portfolio";
import { AdaptiveDetails } from "@/components/ui/AdaptiveDetails";
import Link from "next/link";

export function About() {
    return (
        <Section id="about">
            <SectionHeader title="About" />

            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14">
                <div className="text-body space-y-5 text-muted">
                    <p>
                        I graduated in Information Technology from Cebu Institute of
                        Technology University in 2026. I joined Hayahai Solutions as an
                        intern that January, stayed on as a consultant, and began
                        working on Moodle in October.
                    </p>
                    <p>
                        In my own time I build apps. The current ones are{" "}
                        <Link href="/work/daanvia" className="text-accent underline underline-offset-4">Daanvia</Link>,
                        a motorcycle navigation app that works offline, and{" "}
                        <Link href="/work/paytsek" className="text-accent underline underline-offset-4">PayTsek</Link>,
                        which helps sellers check QR payments.
                    </p>
                </div>

                <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,max(8rem,35%)),1fr))] gap-3 self-start sm:gap-4">
                    {[
                        { k: "Degree", v: "BS Information Technology, 2026" },
                        { k: "Coding competition", v: "PromptQuest 2025 champion" },
                        { k: "University final project", v: "Top 12 of more than 60" },
                    ].map((stat) => (
                        <div
                            key={stat.k}
                            className="border-t border-line py-3"
                        >
                            <dt className="text-sm text-dim">
                                {stat.k}
                            </dt>
                            <dd className="mt-1.5 font-semibold text-foreground">{stat.v}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            <div className="mt-6 border-t border-line-strong md:mt-16">
                <AdaptiveDetails label="What people I’ve worked with say" note="A client and a university adviser" heading>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {testimonials.map((t) => (
                            <figure
                                key={t.name}
                                className="flex h-full flex-col border-t border-line-strong py-4 sm:pr-4"
                            >
                                <blockquote className="flex-1 text-sm leading-relaxed text-foreground/85 sm:text-[0.95rem]">
                                    {t.quote}
                                </blockquote>

                                <figcaption className="mt-5 flex items-start gap-3 border-t border-line pt-4">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line bg-surface text-sm font-semibold text-accent">
                                        {t.name
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")
                                            .slice(0, 2)}
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-sm font-semibold text-foreground">
                                            {t.name}
                                        </span>
                                        <span className="block text-xs text-dim">
                                            {t.role}
                                            {t.company ? ` · ${t.company}` : ""}
                                        </span>
                                    </span>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </AdaptiveDetails>
            </div>
        </Section>
    );
}
