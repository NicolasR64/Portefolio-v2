import { useEffect } from "react"

/** Plays each reveal once when it scrolls into view, starting only when `ready`. */
export default function useReveal(ready: boolean) {
    useEffect(() => {
        if (!ready) return

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible")
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.1 }
        )

        document.querySelectorAll(".reveal, .reveal-line, .reveal-words").forEach((el) => observer.observe(el))

        return () => observer.disconnect()
    }, [ready])
}
