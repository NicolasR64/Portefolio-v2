import type { ReactNode } from "react"
import { ArrowRight, ArrowUpRight } from "./icons"

const PILL_VARIANTS = {
    dark: { pill: "bg-ink text-white", badge: "bg-white text-ink" },
    light: { pill: "bg-surface text-foreground", badge: "bg-ink text-white" },
    outline: { pill: "border border-foreground/20 bg-white/60 text-foreground", badge: "bg-ink text-white" },
}

type PillButtonProps = {
    variant: keyof typeof PILL_VARIANTS
    arrow?: "right" | "up-right"
    href?: string
    type?: "button" | "submit"
    onClick?: () => void
    children: ReactNode
}

export function PillButton({ variant, arrow, href, type = "button", onClick, children }: PillButtonProps) {
    const { pill, badge } = PILL_VARIANTS[variant]
    const className = `group inline-flex items-center gap-3 rounded-full text-sm font-medium transition-transform duration-350 ease-spring hover:scale-104 ${pill} ${arrow ? "py-1.5 pl-6 pr-1.5" : "py-3.5 px-7"}`
    const content = (
        <>
            {children}
            {arrow && (
                <span className={`size-9 grid place-items-center rounded-full text-base ${badge}`}>
                    {arrow === "right"
                        ? <ArrowRight className="transition-transform duration-350 ease-spring group-hover:translate-x-[3px]" />
                        : <ArrowUpRight className="transition-transform duration-350 ease-spring group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
                </span>
            )}
        </>
    )

    return href
        ? <a href={href} className={className}>{content}</a>
        : <button type={type} onClick={onClick} className={className}>{content}</button>
}

export function Eyebrow({ light = false, className = "", children }: { light?: boolean, className?: string, children: ReactNode }) {
    return (
        <p className={`reveal inline-flex items-center gap-2 text-sm font-medium ${light ? "text-white/70" : "text-foreground/70"} ${className}`}>
            <span className="size-1.5 rounded-full bg-current opacity-70" />
            {children}
        </p>
    )
}

/** Heading lines that slide up from a clip, one after the other. */
export function RevealLines({ lines, delay = 120, stagger = 120 }: { lines: string[], delay?: number, stagger?: number }) {
    return lines.map((line, index) => (
        <span key={line} className="reveal-line" style={{ "--delay": `${delay + index * stagger}ms` }}>
            <span>{line}{index < lines.length - 1 && " "}</span>
        </span>
    ))
}
