import { motion } from 'framer-motion'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../../lib/cn'

type ButtonVariant = 'primary' | 'outline' | 'outlineLight' | 'ghost'
type ButtonSize = 'md' | 'lg'

const base =
  'inline-flex items-center justify-center rounded-full font-sans font-bold uppercase tracking-wide whitespace-nowrap select-none cursor-pointer transition-colors'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-hover shadow-pop',
  outline: 'border-2 border-ink text-ink hover:bg-ink hover:text-parchment',
  outlineLight: 'border-2 border-white text-white hover:bg-white hover:text-brand-deep',
  ghost: 'text-white hover:text-sunny',
}

const sizes: Record<ButtonSize, string> = {
  md: 'h-11 px-5 text-xs',
  lg: 'h-12 px-7 text-sm',
}

type ButtonProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  children: ReactNode
  className?: string
} & Omit<ComponentProps<typeof motion.button>, 'children'>

/**
 * Brand button. Renders an <a> when `href` is given.
 * Micro-interaction: springy press/hover scale (disabled for reduced motion
 * automatically by Framer Motion's reduced-motion handling).
 */
export function Button({
  variant = 'primary',
  size = 'md',
  href,
  children,
  className,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className)
  const interaction = {
    whileHover: { scale: 1.045 },
    whileTap: { scale: 0.955 },
    transition: { type: 'spring', stiffness: 400, damping: 17 },
  } as const

  if (href) {
    return (
      <motion.a href={href} className={classes} {...interaction}>
        {children}
      </motion.a>
    )
  }
  return (
    <motion.button className={classes} {...interaction} {...rest}>
      {children}
    </motion.button>
  )
}
