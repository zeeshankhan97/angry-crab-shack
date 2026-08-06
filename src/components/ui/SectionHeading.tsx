import { cn } from '../../lib/cn'
import ScrollFloat from '../../motion/ScrollFloat'
import { Reveal } from '../../motion/Reveal'
import { fadeIn } from '../../motion/variants'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  className?: string
  /** Tailwind text color classes; defaults to white-on-red sections. */
  tone?: 'light' | 'dark'
}

/**
 * Section header: Hobo Std display title animated with ScrollFloat,
 * Century Gothic subtitle fading in underneath.
 */
export function SectionHeading({ title, subtitle, className, tone = 'light' }: SectionHeadingProps) {
  return (
    <div className={cn('text-center', tone === 'light' ? 'text-white' : 'text-ink', className)}>
      <ScrollFloat
        containerClassName="font-display text-display-lg uppercase"
        stagger={0.02}
      >
        {title}
      </ScrollFloat>
      {subtitle && (
        <Reveal as="p" variants={fadeIn} className={cn('mt-3 text-base md:text-lg', tone === 'light' ? 'text-white/85' : 'text-ink-soft')}>
          {subtitle}
        </Reveal>
      )}
    </div>
  )
}
