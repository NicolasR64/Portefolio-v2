import { useEffect, useRef, useState } from "react"
import { closeDialog, openDialog, syncScroll } from "../scroll"
import { CloseIcon, LogoMark, MenuIcon } from "./icons"

const NAV_LINKS = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
]

const formatTime = (now: Date) =>
    now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).replace(/\s/, "").toLowerCase()

const formatDate = (now: Date) =>
    `${now.toLocaleDateString("en-GB", { day: "numeric", month: "long" })}, ${now.getFullYear()}`

function useNow() {
    const [now, setNow] = useState(() => new Date())
    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000)
        return () => clearInterval(timer)
    }, [])
    return now
}

export default function Navbar({ onContact }: { onContact: () => void }) {
    const menuRef = useRef<HTMLDialogElement>(null)
    const now = useNow()
    const closeMenu = () => closeDialog(menuRef.current)
    const glass = "rounded-control border border-line/80 bg-white/40 backdrop-blur-xs"

    return (
        <header className="absolute inset-x-0 top-0 z-50">
            <div className="shell reveal flex items-center justify-between gap-6 py-5 sm:py-6" style={{ "--y": "-14px", "--delay": "150ms" }}>
                <a href="#hero" className="flex items-center gap-2 text-lg font-semibold tracking-tight transition-transform duration-350 ease-spring hover:scale-104">
                    <LogoMark className="text-xl text-accent" /> Nicolas Ravaux
                </a>

                <nav aria-label="Main" className="hidden lg:block">
                    <ul className="flex gap-8 text-sm font-medium">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <a href={link.href} className="inline-block opacity-80 transition duration-350 ease-spring hover:-translate-y-0.5 hover:opacity-100">{link.label}</a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-3">
                    <p className={`hidden md:flex gap-3 px-3 py-2 text-xs text-foreground/70 ${glass}`}>
                        Local time
                        <span className="min-w-14 tabular-nums font-medium text-foreground">{formatTime(now)}</span>
                        <span aria-hidden="true" className="text-foreground/30">•</span>
                        <span className="font-medium">{formatDate(now)}</span>
                    </p>
                    <button type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => openDialog(menuRef.current)} className={`group transition-colors hover:bg-white/70 ${glass}`}>
                        <span className="flex items-center gap-2 px-4 py-2 text-xs font-medium uppercase tracking-wider transition-transform duration-350 ease-spring group-hover:scale-105">
                            <MenuIcon className="text-sm" /> <span className="hidden sm:inline">Menu</span>
                        </span>
                    </button>
                </div>
            </div>

            <dialog ref={menuRef} onClose={syncScroll} aria-label="Menu" className="fixed inset-0 size-full bg-ink text-white">
                <div data-lenis-prevent className="flex flex-col size-full overflow-y-auto">
                    <div className="shell flex items-center justify-between py-5 sm:py-6">
                        <p className="flex items-center gap-2 text-lg font-semibold"><LogoMark className="text-xl text-accent-from" /> Nicolas Ravaux</p>
                        <button type="button" onClick={closeMenu} className="inline-flex items-center gap-2 rounded-control border border-white/15 px-4 py-2 text-xs font-medium uppercase tracking-wider text-white/70 transition-colors hover:border-white/40 hover:text-white">
                            <CloseIcon className="text-sm" /> Close
                        </button>
                    </div>

                    <nav aria-label="Menu" className="shell flex-1 flex flex-col justify-center py-6">
                        <ul className="space-y-1">
                            {NAV_LINKS.map((link, index) => (
                                <li key={link.href} className="animate-rise" style={{ "--delay": `${80 + index * 45}ms` }}>
                                    <a href={link.href} onClick={closeMenu} className="group flex items-baseline gap-4 py-2 text-4xl sm:text-6xl font-semibold tracking-tight">
                                        <span aria-hidden="true" className="text-base font-normal tracking-normal text-white/50 transition-colors duration-300 group-hover:text-accent-from">0{index + 1}</span>
                                        <span className="text-white/70 transition-colors duration-300 group-hover:text-white">{link.label}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="border-t border-white/10">
                        <div className="shell flex flex-col sm:flex-row sm:justify-between gap-3 py-6 text-xs uppercase tracking-wide text-white/60">
                            <p>Local time — {formatTime(now)}</p>
                            <button type="button" onClick={() => { closeMenu(); onContact() }} className="self-start uppercase tracking-wide text-white/70 underline-offset-4 hover:underline hover:text-white">
                                Let's work together →
                            </button>
                        </div>
                    </div>
                </div>
            </dialog>
        </header>
    )
}
