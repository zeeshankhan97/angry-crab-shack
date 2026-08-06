import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ComponentProps, ElementType } from 'react'
import { fadeUp, viewportOnce } from './variants'

type RevealProps = {
  as?: ElementType
  variants?: Variants
  delay?: number
  amount?: number
  className?: string
  children?: React.ReactNode
} & Omit<ComponentProps<typeof motion.div>, 'variants'>

/**
 * Scroll-entrance wrapper. Fades content up once when it enters the viewport.
 * Respects prefers-reduced-motion by rendering visible immediately.
 */
export function Reveal({
  as = 'div',
  variants = fadeUp,
  delay = 0,
  amount = viewportOnce.amount,
  className,
  children,
  ...rest
}: RevealProps) {
  const reduceMotion = useReducedMotion()
  const Tag = motion.create(as)

  if (reduceMotion) {
    const Static = as
    return <Static className={className}>{children}</Static>
  }

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={variants}
      transition={delay ? { delayChildren: delay } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}
