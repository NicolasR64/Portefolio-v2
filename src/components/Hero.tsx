import { useState } from "react"
import heroBase from "../assets/img/hero-base.webp"
import heroReveal from "../assets/img/hero-reveal.webp"
import { experiences } from "../cv"
import LiquidReveal from "./LiquidReveal"
import { ArrowRight, CircleDot, LogoMark } from "./icons"
import { Eyebrow, PillButton, RevealLines } from "./ui"

const MAIN_STACK = ["React", "TypeScript", "C#", "WinDev", "SQL Server", "Power Platform"]

function ExperienceCard() {
    const [{ index, step }, setSlide] = useState({ index: 0, step: 1 })
    const go = (step: number) =>
        setSlide((slide) => ({ index: (slide.index + step + experiences.length) % experiences.length, step }))
    const { title, startDate, endDate } = experiences[index]
    const arrowButton = "size-7 grid place-items-center rounded-full bg-white text-foreground/70 ring-1 ring-line transition-colors hover:text-foreground"

    return (
        <div className="reveal w-full rounded-card-sm bg-white/70 p-2 shadow-sm ring-1 ring-line/70 backdrop-blur-md" style={{ "--y": "16px", "--scale": 0.96, "--delay": "400ms" }}>
            <div className="flex gap-2">
                <div className="w-24 grid place-items-center rounded-control bg-ink text-3xl">
                    <LogoMark className="text-accent-from" />
                </div>
                <div className="flex-1 flex flex-col justify-between gap-2 rounded-control bg-surface/70 p-3">
                    <div key={index} aria-live="polite" className="min-h-20 animate-rise" style={{ "--rise": `${step * 14}px` }}>
                        <p className="text-[.65rem] font-medium uppercase tracking-wider text-foreground/70">{startDate} – {endDate}</p>
                        <p className="text-sm font-medium leading-snug">{title}</p>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex gap-1" aria-hidden="true">
                            {experiences.map((experience, dot) => (
                                <span key={experience.startDate} className={`h-1 rounded-full transition-all duration-300 ${dot === index ? "w-4 bg-foreground/70" : "w-1.5 bg-foreground/20"}`} />
                            ))}
                        </div>
                        <div className="flex gap-1">
                            <button type="button" aria-label="Previous experience" onClick={() => go(-1)} className={arrowButton}><ArrowRight className="rotate-180" /></button>
                            <button type="button" aria-label="Next experience" onClick={() => go(1)} className={arrowButton}><ArrowRight /></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function Hero({ onContact }: { onContact: () => void }) {
    return (
        <section id="hero" className="relative isolate overflow-hidden rounded-b-card bg-[#d1d1d1]">
            <LiquidReveal base={heroBase} reveal={heroReveal} />

            <div className="shell relative z-20 flex flex-col items-start gap-10 pt-28 pb-72 sm:pb-88 lg:min-h-[calc(100lvh-4rem)] lg:justify-between lg:pt-36 lg:pb-12">
                <div className="flex flex-col items-start gap-7">
                    <Eyebrow>Software Developer</Eyebrow>
                    <h1 className="text-5xl md:text-7xl font-semibold leading-[.98] tracking-tight">
                        <RevealLines lines={["Nicolas", "Ravaux"]} delay={250} />
                    </h1>
                    <p className="reveal max-w-[34ch] text-lg leading-relaxed" style={{ "--delay": "650ms" }}>
                        I build reliable business applications — from REST APIs and databases
                        to the interfaces people use every day.
                    </p>
                    <div className="reveal flex flex-wrap gap-3" style={{ "--delay": "750ms" }}>
                        <PillButton variant="dark" arrow="right" onClick={onContact}>Let's work together</PillButton>
                        <PillButton variant="outline" href="#projects">See my projects</PillButton>
                    </div>
                </div>

                <div className="flex flex-col items-start gap-6 w-full max-w-96 lg:max-w-76">
                    <ExperienceCard />
                    <div className="reveal" style={{ "--y": "14px", "--delay": "550ms" }}>
                        <p className="mb-3 text-xs font-medium text-foreground/70">Working with</p>
                        <ul className="flex flex-wrap gap-x-4 gap-y-3 text-xs text-foreground/80">
                            {MAIN_STACK.map((name) => (
                                <li key={name} className="flex items-center gap-1.5"><CircleDot className="text-sm opacity-60" /> {name}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <div className="reveal shell relative z-20" style={{ "--y": "0", "--delay": "900ms" }}>
                <div className="flex items-center justify-between gap-3 border-t border-foreground/10 py-5 text-xs font-medium uppercase tracking-wide text-foreground/80">
                    <p>3 years of experience</p>
                    <p className="hidden sm:block">Open to new opportunities</p>
                    <p>Scroll to explore ↓</p>
                </div>
            </div>
        </section>
    )
}
