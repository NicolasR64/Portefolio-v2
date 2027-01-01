import { useEffect, useRef } from "react"
import { reducedMotion } from "../scroll"

const BRUSH_RADIUS = 150
/** Life of a trail point: it starts at 100% of `reveal` and is back to `base` when it runs out. */
const LIFE_MS = 500
/** Share of that life spent at 100% before the fade starts. */
const HOLD_RATIO = 0.4
/** Gap between two trail points, as a share of the brush radius. Wider gaps make the trail flicker. */
const SPACING = 0.05
/** Beyond this delay between two pointer events, the pointer was at rest. */
const MAX_GAP_MS = 50
const MAX_POINTS = 200
/** The trail is soft, so it is drawn at a quarter of the size to stay cheap with many points. */
const MASK_SCALE = 0.25

type Point = { x: number, y: number, born: number }

/** Shows `base` full-bleed and paints `reveal` over it along the cursor trail. */
export default function LiquidReveal({ base, reveal }: { base: string, reveal: string }) {
    const baseRef = useRef<HTMLImageElement>(null)
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const baseImage = baseRef.current
        const ctx = canvas?.getContext("2d")
        const cover = document.createElement("canvas")
        const coverCtx = cover.getContext("2d")
        const mask = document.createElement("canvas")
        const maskCtx = mask.getContext("2d")
        const brush = document.createElement("canvas")
        const brushCtx = brush.getContext("2d")
        if (reducedMotion || !canvas || !baseImage || !ctx || !coverCtx || !maskCtx || !brushCtx) return

        const dpr = Math.min(window.devicePixelRatio, 2)
        const radius = BRUSH_RADIUS * dpr
        const diameter = Math.ceil(radius * 2)
        brush.width = brush.height = diameter

        const gradient = brushCtx.createRadialGradient(radius, radius, 0, radius, radius, radius)
        gradient.addColorStop(0, "rgba(255,255,255,1)")
        gradient.addColorStop(0.55, "rgba(255,255,255,.82)")
        gradient.addColorStop(1, "rgba(255,255,255,0)")
        brushCtx.fillStyle = gradient
        brushCtx.fillRect(0, 0, diameter, diameter)

        const image = new Image()
        const trail: { points: Point[], anchor: Point | null, head: Point | null } = { points: [], anchor: null, head: null }
        let frame = 0

        const measure = () => {
            canvas.width = cover.width = Math.round(canvas.clientWidth * dpr)
            canvas.height = cover.height = Math.round(canvas.clientHeight * dpr)
            mask.width = Math.ceil(canvas.width * MASK_SCALE / dpr)
            mask.height = Math.ceil(canvas.height * MASK_SCALE / dpr)
            maskCtx.scale(mask.width / canvas.width, mask.height / canvas.height)
            if (!image.naturalWidth) return
            const scale = Math.max(cover.width / image.naturalWidth, cover.height / image.naturalHeight)
            const width = image.naturalWidth * scale
            const height = image.naturalHeight * scale
            // Same framing as the base image, otherwise the two would not line up
            const [x, y] = getComputedStyle(baseImage).objectPosition.split(" ").map((value) => parseFloat(value) / 100)
            coverCtx.drawImage(image, (cover.width - width) * x, (cover.height - height) * y, width, height)
        }

        const tick = (now: number) => {
            const isAlive = (point: Point) => now - point.born < LIFE_MS
            trail.points = trail.points.filter(isAlive)
            if (trail.head && !isAlive(trail.head)) trail.head = null

            ctx.globalCompositeOperation = "source-over"
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            if (!trail.head && trail.points.length === 0) {
                frame = 0
                return
            }

            maskCtx.clearRect(0, 0, canvas.width, canvas.height)
            // Each stamp replaces the opacity under it instead of adding to it, so overlaps fade at the right pace
            for (const { x, y, born } of trail.head ? [...trail.points, trail.head] : trail.points) {
                maskCtx.globalAlpha = 1
                maskCtx.globalCompositeOperation = "destination-out"
                maskCtx.drawImage(brush, x - radius, y - radius)
                maskCtx.globalAlpha = Math.min((1 - (now - born) / LIFE_MS) / (1 - HOLD_RATIO), 1)
                maskCtx.globalCompositeOperation = "lighter"
                maskCtx.drawImage(brush, x - radius, y - radius)
            }
            ctx.drawImage(mask, 0, 0, canvas.width, canvas.height)
            ctx.globalCompositeOperation = "source-in"
            ctx.drawImage(cover, 0, 0)
            frame = requestAnimationFrame(tick)
        }

        const onPointerMove = (event: PointerEvent) => {
            const rect = canvas.getBoundingClientRect()
            const x = (event.clientX - rect.left) * dpr
            const y = (event.clientY - rect.top) * dpr
            if (x < -radius || y < -radius || x > canvas.width + radius || y > canvas.height + radius) {
                trail.anchor = null
                return
            }
            const born = performance.now()
            if (!trail.anchor && trail.head) trail.points.push(trail.head)
            // Ages are spread along the segment too, otherwise it would fade as one block
            const since = Math.max(trail.head?.born ?? born, born - MAX_GAP_MS)
            const from: Point = trail.anchor ?? { x, y, born }
            const distance = Math.hypot(x - from.x, y - from.y)
            const count = Math.min(Math.floor(distance / (radius * SPACING)), MAX_POINTS)
            for (let i = 1; i <= count; i++) {
                const t = i / count
                trail.points.push({ x: from.x + (x - from.x) * t, y: from.y + (y - from.y) * t, born: since + (born - since) * t })
            }
            // Short moves only shift the head, so a slow pointer does not pile up points
            trail.head = { x, y, born }
            if (!trail.anchor) trail.points.push(trail.head)
            if (!trail.anchor || count > 0) trail.anchor = trail.head
            frame ||= requestAnimationFrame(tick)
        }

        image.onload = () => {
            measure()
            window.addEventListener("pointermove", onPointerMove)
        }
        image.src = reveal

        const observer = new ResizeObserver(measure)
        observer.observe(canvas)

        return () => {
            image.onload = null
            observer.disconnect()
            window.removeEventListener("pointermove", onPointerMove)
            cancelAnimationFrame(frame)
        }
    }, [reveal])

    return (
        <div className="absolute inset-x-0 bottom-0 z-0 h-80 sm:h-96 max-lg:mask-[linear-gradient(transparent,black_4rem)] lg:h-full" aria-hidden="true">
            <img ref={baseRef} src={base} alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover object-right lg:object-[30%_50%]" />
            <canvas ref={canvasRef} className="absolute inset-0 size-full pointer-events-none" />
        </div>
    )
}
