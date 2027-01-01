import { useState, type FormEvent, type RefObject } from "react"
import { contactLinks } from "../cv"
import { closeDialog, syncScroll } from "../scroll"
import { CloseIcon, LogoMark } from "./icons"
import { PillButton } from "./ui"

const email = contactLinks.find((link) => link.label === "Email")!

const field = "w-full rounded-control border border-foreground/20 bg-surface/50 px-4 py-3 text-sm placeholder:text-muted transition-colors focus:border-foreground/40 focus:bg-white"

/** There is no back end: the form opens the visitor's email app with the message ready to send. */
export default function ContactModal({ ref }: { ref: RefObject<HTMLDialogElement | null> }) {
    const [sent, setSent] = useState(false)
    const close = () => closeDialog(ref.current)

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const subject = encodeURIComponent(`Portfolio – message from ${data.get("name")}`)
        window.location.href = `${email.href}?subject=${subject}&body=${encodeURIComponent(String(data.get("message")))}`
        setSent(true)
    }

    return (
        <dialog
            ref={ref}
            aria-labelledby="contact-modal-title"
            onClose={() => { syncScroll(); setSent(false) }}
            onClick={(event) => { if (event.target === event.currentTarget) close() }}
            className="m-auto max-sm:mb-4 w-[calc(100%-2rem)] max-w-lg rounded-card bg-white text-foreground shadow-2xl ring-1 ring-line backdrop:bg-foreground/30 backdrop:backdrop-blur-lg"
            style={{ "--dialog-y": "28px" }}
        >
            <div data-lenis-prevent className="relative max-h-[calc(100dvh-2rem)] overflow-y-auto p-6 sm:p-8">
                <button type="button" aria-label="Close" onClick={close} className="absolute right-4 top-4 size-9 grid place-items-center rounded-full bg-surface text-foreground/70 transition-colors hover:bg-surface-2 hover:text-foreground">
                    <CloseIcon className="text-sm" />
                </button>

                {sent ? (
                    <div role="status" className="flex flex-col items-center gap-4 py-8 text-center">
                        <span className="size-14 grid place-items-center rounded-full bg-ink text-2xl text-accent-from"><LogoMark /></span>
                        <h2 id="contact-modal-title" className="text-2xl font-semibold">Almost there</h2>
                        <p className="max-w-[36ch] text-sm leading-relaxed text-foreground/70">
                            Your message is ready in your email app, you only have to send it.
                            If nothing opened, write to me at <a href={email.href} className="font-medium text-accent underline">{email.value}</a>.
                        </p>
                        <PillButton variant="dark" onClick={close}>Close</PillButton>
                    </div>
                ) : (
                    <>
                        <p className="flex items-center gap-2 text-sm font-medium text-foreground/70">
                            <span className="size-1.5 rounded-full bg-accent" /> Let's work together
                        </p>
                        <h2 id="contact-modal-title" className="mt-1.5 mb-6 pr-8 text-2xl sm:text-3xl font-semibold tracking-tight">Tell me about your project.</h2>
                        <form onSubmit={onSubmit} className="flex flex-col gap-4">
                            <label className="flex flex-col gap-2 text-xs font-medium uppercase tracking-wide text-foreground/70">
                                Name
                                <input name="name" autoComplete="name" required placeholder="Your name" className={field} />
                            </label>
                            <label className="flex flex-col gap-2 text-xs font-medium uppercase tracking-wide text-foreground/70">
                                Message
                                <textarea name="message" rows={4} required placeholder="A few words about your project or opportunity." className={`${field} resize-none`} />
                            </label>
                            <div className="mt-2 flex items-center justify-between gap-4">
                                <p className="text-xs text-foreground/70">Opens your email app.</p>
                                <PillButton variant="dark" arrow="up-right" type="submit">Write the email</PillButton>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </dialog>
    )
}
