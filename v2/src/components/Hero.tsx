import { ArrowDownRight } from "lucide-react";
import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { hayahai, moodle } from "@/lib/site";

export function Hero() {
    return (
        <Section id="home" className="hero-section">
            <div className="hero-byline">
                <span>Software developer</span>
                <span>Cebu City, Philippines</span>
            </div>
            <div className="hero-intro">
                <h1 className="text-display">Danrave C. Keh</h1>
                <div className="hero-summary">
                    <p className="hero-copy">
                        I build and fix the software people use to take online courses,
                        book ferry trips and send invoices.
                    </p>
                    <p className="hero-now">
                        I work on Moodle, the online learning platform, and on
                        Hayahai’s ferry booking website. I also take freelance projects.
                    </p>
                    <div className="hero-actions">
                        <a href="#experience" className="editorial-link">
                            See what I do at work <ArrowDownRight aria-hidden className="h-4 w-4" />
                        </a>
                        <a href="#services" className="editorial-link">
                            What I can build for you <ArrowDownRight aria-hidden className="h-4 w-4" />
                        </a>
                        <a href="#contact" className="editorial-link">
                            Get in touch <ArrowDownRight aria-hidden className="h-4 w-4" />
                        </a>
                    </div>
                </div>
                <figure className="hero-profile">
                    <Image
                        src="/assets/danrave-headshot.webp"
                        alt="Danrave C. Keh"
                        width={112}
                        height={140}
                        preload
                        className="hero-portrait"
                    />
                    <figcaption className="space-y-2">
                        <p><span className="block font-semibold text-foreground">Junior Developer</span>{moodle.name}</p>
                        <p><span className="block font-semibold text-foreground">Software Developer Consultant</span>{hayahai.name}</p>
                    </figcaption>
                </figure>
            </div>
        </Section>
    );
}
