import Lenis from "lenis"

export const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

history.scrollRestoration = "manual"

const lenis = new Lenis({ autoRaf: true, anchors: true })
// The intro loader holds the page until it leaves
if (!reducedMotion) lenis.stop()

/** Locks page scroll while a dialog is open, releases it otherwise. */
export function syncScroll() {
    if (document.querySelector("dialog[open]")) lenis.stop()
    else lenis.start()
}

export function openDialog(dialog: HTMLDialogElement | null) {
    dialog?.showModal()
    syncScroll()
}

export function closeDialog(dialog: HTMLDialogElement | null) {
    dialog?.close()
    syncScroll()
}
