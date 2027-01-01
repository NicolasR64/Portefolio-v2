import type { ReactNode } from "react"

type IconProps = { className?: string }

function Icon({ className = "", children, ...svg }: IconProps & { children: ReactNode, viewBox?: string, fill?: string, stroke?: string, strokeWidth?: number }) {
    return (
        <svg className={`size-[1em] shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...svg}>
            {children}
        </svg>
    )
}

export const LogoMark = (props: IconProps) => (
    <Icon {...props} viewBox="0 0 48 48" fill="currentColor" stroke="none">
        <path d="M24 2c2.2 13.8 7.9 19.6 22 22-14.1 2.4-19.8 8.2-22 22-2.2-13.8-7.9-19.6-22-22 14.1-2.4 19.8-8.2 22-22Z" />
    </Icon>
)
export const ArrowRight = (props: IconProps) => <Icon {...props}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>
export const ArrowUpRight = (props: IconProps) => <Icon {...props}><path d="M7 17 17 7M8 7h9v9" /></Icon>
export const CloseIcon = (props: IconProps) => <Icon {...props}><path d="M4 4l16 16M20 4 4 20" /></Icon>
export const MenuIcon = (props: IconProps) => <Icon {...props}><path d="M4 6h16M4 12h16M4 18h16" /></Icon>
export const MailIcon = (props: IconProps) => <Icon {...props}><path d="M3 6h18v12H3zM3 7l9 6 9-6" /></Icon>
export const Globe = (props: IconProps) => (
    <Icon {...props} strokeWidth={1.4}>
        <circle cx="12" cy="12" r="9.25" />
        <path d="M12 2.75c2.6 2.3 4 5.8 4 9.25s-1.4 6.95-4 9.25c-2.6-2.3-4-5.8-4-9.25s1.4-6.95 4-9.25zM2.75 12h18.5" />
    </Icon>
)
export const CircleDot = (props: IconProps) => (
    <Icon {...props} strokeWidth={1.6}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none" />
    </Icon>
)
