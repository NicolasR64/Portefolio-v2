import { useLayoutEffect, useRef, useState } from "react"
import { SKILL_CATEGORIES, type Skill, type skill_categories } from "../type"
import { Eyebrow, RevealLines } from "./ui"

export default function SkillSection({ skills }: { skills: Skill[] }) {
    const [category, setCategory] = useState<skill_categories>(SKILL_CATEGORIES[0])
    const contentRef = useRef<HTMLUListElement>(null)
    const [height, setHeight] = useState<number>()

    useLayoutEffect(() => {
        const content = contentRef.current
        if (!content) return

        const observer = new ResizeObserver(() => setHeight(content.offsetHeight))
        observer.observe(content)

        return () => observer.disconnect()
    }, [])

    return (
        <section id="skills" className="shell pb-20 lg:pb-28">
            <Eyebrow>Toolbox</Eyebrow>
            <div className="mt-5 mb-10 flex flex-wrap items-end justify-between gap-6">
                <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight"><RevealLines lines={["Skills"]} /></h2>
                <div role="group" aria-label="Filter skills by category" className="reveal flex flex-wrap gap-2">
                    {SKILL_CATEGORIES.map((skillCategory) => (
                        <button key={skillCategory} type="button" aria-pressed={category === skillCategory} onClick={() => setCategory(skillCategory)} className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${category === skillCategory ? "bg-ink text-white" : "bg-surface hover:bg-surface-2"}`}>
                            {skillCategory}
                        </button>
                    ))}
                </div>
            </div>
            <div className="overflow-hidden transition-[height] duration-500 ease-in-out" style={{ height }}>
                <ul ref={contentRef} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                    {skills.filter((skill) => skill.categories.includes(category)).map((skill, index) => (
                        <li key={category + skill.name} className="animate-rise" style={{ "--delay": `${index * 50}ms` }}>
                            <a href={skill.link} target="_blank" rel="noopener noreferrer" className="group flex flex-col justify-between gap-8 h-full rounded-card-sm bg-surface p-5 font-medium transition-colors hover:bg-surface-2 focus-visible:-outline-offset-2">
                                <img src={skill.image} alt="" loading="lazy" decoding="async" width={48} height={48} className="size-12 object-contain transition-transform duration-350 ease-spring group-hover:scale-110" />
                                {skill.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
