import { contactLinks } from "../cv"
import { ArrowUpRight, Globe, MailIcon } from "./icons"
import { Eyebrow, PillButton } from "./ui"

const STATEMENT = [
    { text: "Software developer with 3 years of experience in demanding environments,", className: "" },
    { text: "specialised in designing and delivering complete business solutions.", className: "text-muted" },
]

const WORDS = STATEMENT.flatMap(({ text, className }) => text.split(" ").map((word) => ({ word, className })))

const FACTS = [
    { title: "Education", lines: ["Bachelor in Application Development", "HELHa, Charleroi · 2020 – 2023"] },
    { title: "Languages", lines: ["French · native", "English · professional"] },
    { title: "Interests", lines: ["Programming", "Ice hockey", "Gardening & horticulture"] },
]

export default function AboutSection() {
    return (
        <section id="about" className="shell grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
            <div className="relative flex flex-col justify-between min-h-56 lg:min-h-80 lg:self-stretch">
                <Globe className="absolute -left-4 lg:-left-6 top-1/2 -translate-y-1/2 text-[12rem] sm:text-[16rem] lg:text-[20rem] text-foreground/10" />
                <Eyebrow className="relative self-start">About me</Eyebrow>
                <p className="reveal relative max-w-96 leading-relaxed text-foreground/80">
                    I quickly pick up new tech stacks and enjoy working closely with teams on complex projects.
                </p>
            </div>

            <div className="flex flex-col gap-10">
                <h2 className="reveal-words text-2xl sm:text-3xl font-medium leading-snug tracking-tight">
                    {WORDS.map(({ word, className }, index) => (
                        // The space between inline-block words has to sit outside them
                        [<span key={index} className={className} style={{ "--delay": `${index * 35}ms` }}>{word}</span>, " "]
                    ))}
                </h2>
                <p className="reveal leading-relaxed text-foreground/80">
                    Rigorous, autonomous and quality-driven, with experience in API,
                    business data management and technical migrations.
                </p>

                <dl className="reveal grid gap-6 sm:grid-cols-3 border-t border-line pt-6 text-sm">
                    {FACTS.map(({ title, lines }) => (
                        <div key={title}>
                            <dt className="mb-2 text-foreground/60">{title}</dt>
                            {lines.map((line) => <dd key={line} className="leading-relaxed">{line}</dd>)}
                        </div>
                    ))}
                </dl>

                <div className="reveal flex flex-wrap items-end justify-between gap-6 border-t border-line pt-6">
                    <div>
                        <p className="mb-3 text-sm text-foreground/60">Find me online</p>
                        <ul className="flex gap-2">
                            {contactLinks.map(({ label, href }, index) => (
                                <li key={label}>
                                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={`group flex items-center gap-2 h-9 rounded-full px-4 text-sm ${index === 0 ? "bg-accent text-white" : "bg-surface text-foreground/80"}`}>
                                        {label}
                                        <span className="transition-transform duration-350 ease-spring group-hover:scale-118">{index === 0 ? <MailIcon /> : <ArrowUpRight />}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <PillButton variant="outline" arrow="right" href="#experience">See my experience</PillButton>
                </div>
            </div>
        </section>
    )
}
