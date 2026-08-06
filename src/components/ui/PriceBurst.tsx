import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

interface PriceBurstProps {
  kicker?: string
  price: string
  className?: string
}

/* Figma "Star 2" silhouette — reused at three scales for the layered badge. */
const STAR_PATH =
  'M41.4801 0.793457C43.178 -0.264486 45.3298 -0.264485 47.0276 0.793458L54.3447 5.35272C55.1508 5.85499 56.0781 6.12896 57.0277 6.14539L65.6348 6.29433C67.6279 6.32882 69.4292 7.49011 70.2833 9.29124L74.0095 17.1492C74.4137 18.0015 75.0402 18.729 75.8232 19.2552L83.0218 24.0927C84.6655 25.1973 85.5469 27.1336 85.3006 29.0986L84.2125 37.7768C84.0958 38.7075 84.2308 39.6525 84.6035 40.5133L88.0759 48.5333C88.8613 50.3473 88.5601 52.4488 87.2968 53.9692L81.7291 60.6701C81.1284 61.3931 80.733 62.2642 80.5843 63.1924L79.2033 71.8127C78.889 73.7743 77.4935 75.39 75.5985 75.9862L67.3622 78.5776C66.4589 78.8618 65.6493 79.3853 65.0195 80.0924L59.2625 86.5564C57.9333 88.0489 55.8714 88.6562 53.9454 88.1226L45.6542 85.8256C44.7379 85.5718 43.7698 85.5718 42.8535 85.8256L34.5623 88.1226C32.6363 88.6562 30.5744 88.0489 29.2452 86.5564L23.4882 80.0924C22.8584 79.3853 22.0489 78.8618 21.1456 78.5776L12.9093 75.9862C11.0142 75.39 9.6187 73.7743 9.30444 71.8127L7.92343 63.1924C7.77474 62.2642 7.37935 61.3931 6.77863 60.6701L1.21091 53.9692C-0.0523779 52.4488 -0.353561 50.3473 0.431849 48.5333L3.90423 40.5133C4.27693 39.6525 4.41196 38.7075 4.29526 37.7768L3.20716 29.0986C2.96078 27.1336 3.8422 25.1973 5.48594 24.0927L12.6845 19.2552C13.4675 18.729 14.0941 18.0015 14.4982 17.1492L18.2245 9.29124C19.0786 7.49011 20.8798 6.32882 22.8729 6.29433L31.48 6.14539C32.4296 6.12896 33.357 5.85498 34.163 5.35272L41.4801 0.793457Z'

const CX = 44.25
const CY = 44.16

function starTransform(scale: number) {
  return `translate(${CX} ${CY}) scale(${scale}) translate(${-CX} ${-CY})`
}

/**
 * Starburst price badge ("For only $50") — layered like the Figma: red
 * outline, white ring, yellow star. Rocks gently to draw the eye.
 */
export function PriceBurst({ kicker = 'For only', price, className }: PriceBurstProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={cn('relative grid size-24 place-items-center md:size-27', className)}
      animate={reduceMotion ? undefined : { rotate: [-6, 6, -6] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg
        viewBox="0 0 88.5077 88.3132"
        className="absolute inset-0 size-full overflow-visible"
        aria-hidden="true"
      >
        <path d={STAR_PATH} transform={starTransform(1.17)} className="fill-brand-hover" />
        <path d={STAR_PATH} transform={starTransform(1.08)} className="fill-white" />
        <path d={STAR_PATH} className="fill-sunny" />
      </svg>
      <div className="relative text-center leading-none text-ink">
        <div className="font-sans text-[11px] md:text-xs">{kicker}</div>
        <div className="mt-1 font-sans text-3xl font-bold tracking-tight md:text-[34px]">{price}</div>
      </div>
    </motion.div>
  )
}
