import { useEffect, useState } from "react"
import { LogoMark } from "./icons"

const FILL_MS = 1300
const EXIT_MS = 700

const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2

export default function PageLoader({ onDone }: { onDone: () => void }) {
    const [progress, setProgress] = useState(0)
    const leaving = progress === 100

    useEffect(() => {
        let frame = 0
        let start: number | undefined
        const tick = (now: number) => {
            start ??= now
            const t = Math.min((now - start) / FILL_MS, 1)
            setProgress(Math.round(easeInOutCubic(t) * 100))
            if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(frame)
    }, [])

    useEffect(() => {
        if (!leaving) return
        const timer = setTimeout(onDone, EXIT_MS)
        return () => clearTimeout(timer)
    }, [leaving, onDone])

    return (
        <div className={`fixed inset-0 z-120 flex flex-col items-center justify-center gap-8 bg-ink text-white rounded-b-card transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${leaving ? "-translate-y-full" : ""}`}>
            <div className={`flex flex-col items-center gap-5 text-center transition duration-500 ${leaving ? "opacity-0 -translate-y-3" : ""}`}>
                <p className="flex items-center gap-3 text-2xl sm:text-3xl font-semibold">
                    <LogoMark className="text-3xl text-accent-from" /> Nicolas Ravaux
                </p>
                <p className="max-w-[24ch] text-sm text-white/60">I build reliable business applications.</p>
            </div>
            <div className="flex flex-col gap-3 w-[min(22rem,72vw)]" aria-hidden="true">
                <div className="h-px bg-white/15">
                    <div className="h-full bg-accent-from" style={{ width: `${progress}%` }} />
                </div>
                <div className="flex justify-between text-xs font-medium uppercase tracking-wider text-white/60">
                    <span>Loading</span>
                    <span className="tabular-nums text-white/80">{String(progress).padStart(3, "0")}</span>
                </div>
            </div>
        </div>
    )
}
