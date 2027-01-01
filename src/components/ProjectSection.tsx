import type { Project } from "../type"
import { ArrowUpRight } from "./icons"
import { Eyebrow, RevealLines } from "./ui"

function ProjectCard({ project }: { project: Project }) {
    return (
        <article className="group relative flex flex-col h-full overflow-hidden rounded-card bg-ink p-6 sm:p-8 text-white ring-1 ring-white/5 transition-transform duration-500 ease-settle hover:-translate-y-2 hover:scale-[1.012]">
            <div className="flex items-center justify-between gap-4 min-h-11 text-xs uppercase tracking-wide text-white/60">
                <p>{project.type} — {project.date}</p>
                {project.links.length > 0 && (
                    <span className="size-11 shrink-0 grid place-items-center rounded-full bg-white/10 text-base text-white ring-1 ring-white/15 transition-transform duration-350 ease-spring group-hover:rotate-45 group-hover:scale-108">
                        <ArrowUpRight />
                    </span>
                )}
            </div>

            <div className={`my-6 aspect-[1000/466] overflow-hidden rounded-card-sm ${project.imageType === "logo" ? "bg-surface p-4" : "bg-white/5"}`}>
                <img src={project.image} alt={project.title} loading="lazy" decoding="async" className={`size-full ${project.imageType === "logo" ? "object-contain" : "object-cover"}`} />
            </div>

            <h3 className="text-2xl sm:text-3xl font-medium leading-tight tracking-tight">{project.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/65">{project.description}</p>
            {project.links.map((link) => (
                // The pseudo-element makes the whole card clickable
                <a key={link} href={link} target="_blank" rel="noopener noreferrer" className="mt-4 self-start text-sm font-medium text-accent-from underline-offset-4 hover:underline after:absolute after:inset-0">
                    {link.includes("github.com") ? "View on GitHub" : "Visit website"}
                </a>
            ))}
            <ul className="mt-auto pt-6 flex flex-wrap gap-2 text-sm">
                {project.technologies.map((technology) => (
                    <li key={technology} className="rounded-full border border-white/25 px-4 py-2">{technology}</li>
                ))}
            </ul>
        </article>
    )
}

export default function ProjectSection({ projects }: { projects: Project[] }) {
    return (
        <section id="projects" className="shell flex flex-col items-center pt-10 pb-20 lg:pb-28">
            <Eyebrow className="rounded-full border border-line px-4 py-1.5">Portfolio</Eyebrow>
            <h2 className="mt-5 mb-12 text-4xl sm:text-5xl font-semibold tracking-tight"><RevealLines lines={["Projects"]} /></h2>
            <ul className="grid w-full gap-6 md:grid-cols-2">
                {projects.map((project, index) => (
                    <li key={project.title} className="reveal" style={{ "--y": "48px", "--delay": `${index % 2 * 90}ms` }}>
                        <ProjectCard project={project} />
                    </li>
                ))}
            </ul>
        </section>
    )
}
