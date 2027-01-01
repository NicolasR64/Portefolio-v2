import { ArrowRight } from "./icons"

const TILES = [
    { content: "Rigorous", className: "bg-surface" },
    { content: "Autonomous", className: "bg-linear-to-br from-accent-from to-accent-to text-white" },
    { content: <ArrowRight className="text-4xl sm:text-5xl" />, className: "bg-ink text-white" },
    { content: "Quality-driven", className: "bg-surface/60 text-foreground/60" },
]

/** Decorative echo of the About text, so it is hidden from screen readers. */
export default function CreateBand() {
    return (
        <div aria-hidden="true" className="shell flex flex-col gap-3 py-10 sm:flex-row sm:gap-4">
            {TILES.map(({ content, className }, index) => (
                <div key={index} className="reveal flex-1" style={{ "--y": "28px", "--delay": `${index * 120}ms` }}>
                    <div className={`grid place-items-center h-24 sm:h-40 rounded-full text-3xl sm:text-xl lg:text-3xl font-medium transition-transform duration-350 ease-spring hover:scale-103 ${className}`}>
                        {content}
                    </div>
                </div>
            ))}
        </div>
    )
}
