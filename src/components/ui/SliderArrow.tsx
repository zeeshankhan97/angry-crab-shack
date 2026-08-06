import { motion } from 'framer-motion'

interface SliderArrowProps {
  dir: 'left' | 'right'
  onClick: () => void
  className?: string
}

/** Shared dark rounded-square carousel arrow (offer slider + events slider). */
export function SliderArrow({ dir, onClick, className }: SliderArrowProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={dir === 'left' ? 'Previous' : 'Next'}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      className={`grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl bg-brand-card text-white shadow-pop transition-colors hover:bg-brand md:size-12 ${className ?? ''}`}
    >
      <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-2" aria-hidden="true">
        <path
          d={dir === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.button>
  )
}
