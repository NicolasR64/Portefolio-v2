import { contactLinks } from "../cv"
import { ArrowUpRight, LogoMark } from "./icons"
import { PillButton, RevealLines } from "./ui"

const currentYear = new Date().getFullYear()

export default function ContactSection({ onContact }: { onContact: () => void }) {
    return (
        <footer id="contact" className="relative overflow-hidden rounded-t-card bg-ink text-white">
            <div className="shell relative z-10 pt-20 pb-10 lg:pt-24">
                <div className="flex flex-col items-start gap-8 border-b border-white/10 pb-16 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
                            <RevealLines lines={["Let's work", "together"]} stagger={100} />
                        </h2>
                        <p className="reveal mt-6 max-w-xl leading-relaxed text-white/70">
                            I'm open to new opportunities and always happy to talk about a project.
                            The fastest way to reach me is by email.
                        </p>
                    </div>
                    <PillButton variant="light" arrow="up-right" onClick={onContact}>Send me a message</PillButton>
                </div>

                <ul className="grid gap-4 py-16 lg:grid-cols-3">
                    {contactLinks.map((link, index) => {
                        const isExternal = link.href.startsWith("http")
                        return (
                            <li key={link.label} className="reveal" style={{ "--y": "20px", "--delay": `${index * 90}ms` }}>
                                <a
                                    href={link.href}
                                    download={link.download || undefined}
                                    target={isExternal ? "_blank" : undefined}
                                    rel={isExternal ? "noopener noreferrer" : undefined}
                                    className="group flex items-center justify-between gap-4 rounded-card-sm border border-white/15 px-6 py-5 transition-colors hover:border-white/40 hover:bg-white/5"
                                >
                                    <span className="min-w-0">
                                        <span className="block mb-1 text-xs uppercase tracking-wide text-white/60">{link.label}</span>
                                        <span className="block font-medium wrap-anywhere">{link.value}</span>
                                    </span>
                                    <ArrowUpRight className="text-xl text-accent-from transition-transform duration-350 ease-spring group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>
                            </li>
                        )
                    })}
                </ul>

                <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row">
                    <p className="flex items-center gap-2"><LogoMark className="text-accent-from" /> Software Developer</p>
                    <p>© {currentYear} Nicolas Ravaux</p>
                </div>
            </div>
            <div className="watermark -bottom-6 text-white/5" aria-hidden="true">RAVAUX</div>
        </footer>
    )
}
