import type { CSSProperties, ReactNode } from 'react'

interface MarqueeProps {
  children: ReactNode
  /** Seconds for one full loop of the duplicated track. */
  duration?: number
  className?: string
  /** Gap between items, any CSS length. */
  gap?: string
  label?: string
  /** Scroll the opposite way (right-to-left becomes left-to-right). */
  reverse?: boolean
}

/**
 * Infinite horizontal marquee. Content is duplicated once (aria-hidden)
 * and the track translates -50%. Pauses on hover; disabled entirely
 * under prefers-reduced-motion (falls back to native scroll).
 */
export function Marquee({
  children,
  duration = 40,
  className = '',
  gap = '2rem',
  label,
  reverse = false,
}: MarqueeProps) {
  return (
    <div
      className={`group overflow-x-hidden motion-reduce:overflow-x-auto ${className}`}
      aria-label={label}
    >
      {/* Track must be exactly 2× one half for the -50% loop to be seamless,
          so the gap lives inside each half (as paddingRight), not between them. */}
      <div
        className={`flex w-max animate-marquee group-hover:[animation-play-state:paused] ${reverse ? '[animation-direction:reverse]' : ''}`}
        style={{ '--marquee-duration': `${duration}s` } as CSSProperties}
      >
        <div className="flex shrink-0 items-center" style={{ gap, paddingRight: gap }}>
          {children}
        </div>
        <div
          className="flex shrink-0 items-center"
          style={{ gap, paddingRight: gap }}
          aria-hidden="true"
        >
          {children}
        </div>
      </div>
    </div>
  )
}
