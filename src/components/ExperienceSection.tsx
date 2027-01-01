import type { Experience } from "../type"
import { Eyebrow, RevealLines } from "./ui"

export default function ExperienceSection({ experiences }: { experiences: Experience[] }) {
    return (
        <section id="experience" className="shell py-20 lg:py-28">
            <Eyebrow>Career</Eyebrow>
            <h2 className="mt-5 mb-12 sm:mb-14 text-4xl sm:text-5xl font-semibold tracking-tight"><RevealLines lines={["Experience"]} /></h2>
            <ol>
                {experiences.map((experience, index) => (
                    <li key={experience.startDate} className="reveal border-t border-line first:border-t-0" style={{ "--y": "24px", "--delay": `${index * 80}ms` }}>
                        <article className="grid gap-x-6 gap-y-4 rounded-card-sm py-8 sm:px-6 transition-all duration-500 ease-settle hover:bg-surface sm:hover:pl-8 sm:hover:pr-4 sm:grid-cols-[2.5rem_1fr_auto] lg:grid-cols-[2.5rem_1fr_1fr_auto]">
                            <span aria-hidden="true" className="pt-1 text-sm font-medium text-foreground/60">0{index + 1}</span>
                            <div>
                                <h3 className="text-2xl sm:text-3xl font-medium leading-tight tracking-tight">{experience.title}</h3>
                                <p className="mt-2 text-sm font-medium text-accent">{experience.startDate} – {experience.endDate}</p>
                            </div>
                            <div className="sm:col-start-2 lg:col-start-3">
                                <p className="text-sm leading-relaxed text-foreground/70">{experience.description}</p>
                                <ul className="mt-4 flex flex-wrap gap-2 text-xs">
                                    {experience.technologies.map((technology) => (
                                        <li key={technology} className="rounded-full border border-foreground/15 px-3 py-1.5">{technology}</li>
                                    ))}
                                </ul>
                            </div>
                            <img src={experience.image} alt="Easi" loading="lazy" decoding="async" className="w-24 h-16 rounded-control object-cover sm:row-start-1 sm:col-start-3 lg:col-start-4" />
                        </article>
                    </li>
                ))}
            </ol>
        </section>
    )
}
