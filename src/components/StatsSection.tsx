import { useEffect, useRef, useState } from "react"
import { projects, skills } from "../cv"
import { reducedMotion } from "../scroll"
import { Eyebrow, RevealLines } from "./ui"

const STATS = [
    { value: 3, suffix: "", label: "Years of experience" },
    { value: 10, suffix: "k+", label: "People using the ERP I worked on" },
    { value: skills.length, suffix: "", label: "Technologies and tools" },
    { value: projects.length, suffix: "", label: "Projects in this portfolio" },
]

/** Counts up with the scroll: 0 when the number enters the viewport, `value` once it is centred. */
function CountUp({ value, suffix }: { value: number, suffix: string }) {
    const ref = useRef<HTMLSpanElement>(null)
    const [count, setCount] = useState(reducedMotion ? value : 0)

    useEffect(() => {
        if (reducedMotion) return
        const update = () => {
            const { top, height } = ref.current!.getBoundingClientRect()
            const progress = (window.innerHeight - top) / (window.innerHeight / 2 + height / 2)
            setCount(Math.round(Math.min(Math.max(progress, 0), 1) * value))
        }
        update()
        window.addEventListener("scroll", update, { passive: true })
        window.addEventListener("resize", update)
        return () => {
            window.removeEventListener("scroll", update)
            window.removeEventListener("resize", update)
        }
    }, [value])

    return (
        <>
            <span ref={ref} aria-hidden="true" className="tabular-nums">{count}{suffix}</span>
            <span className="sr-only">{value}{suffix}</span>
        </>
    )
}

export default function StatsSection() {
    return (
        <section className="shell pb-20 lg:pb-28">
            <div className="reveal rounded-card bg-ink px-6 py-12 sm:px-8 sm:py-16 md:px-16 text-white" style={{ "--y": "40px", "--scale": 0.99 }}>
                <Eyebrow light>By the numbers</Eyebrow>
                <h2 className="mt-4 max-w-[24ch] text-3xl md:text-4xl font-medium tracking-tight">
                    <RevealLines lines={["Designing and delivering complete business solutions."]} />
                </h2>
                <ul className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
                    {STATS.map(({ value, suffix, label }, index) => (
                        <li key={label} className="reveal" style={{ "--y": "20px", "--delay": `${index * 90}ms` }}>
                            <p className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight"><CountUp value={value} suffix={suffix} /></p>
                            <p className="mt-3 text-sm text-white/65">{label}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
