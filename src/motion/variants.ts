import type { Variants, Transition } from 'framer-motion'

/**
 * Shared motion vocabulary.
 * Rule of thumb: entrances rise + fade with `springSoft`;
 * playful elements (badges, mascots, food shots) use `springCrab` overshoot.
 */

export const springCrab: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 18,
  mass: 0.9,
}

export const springSoft: Transition = {
  type: 'spring',
  stiffness: 120,
  damping: 20,
  mass: 1,
}

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: springSoft },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
}

export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: { opacity: 1, scale: 1, transition: springCrab },
}

/** Parchment cards drift in with a slight tilt, like tossed paper. */
export const tossIn = (rotate = -4): Variants => ({
  hidden: { opacity: 0, y: 48, rotate },
  visible: { opacity: 1, y: 0, rotate: 0, transition: springSoft },
})

export const staggerChildren = (stagger = 0.12, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
})

/** Default viewport config for whileInView entrances. */
export const viewportOnce = { once: true, amount: 0.25 } as const
