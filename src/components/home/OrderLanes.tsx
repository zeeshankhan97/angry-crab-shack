import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { laneRows, type Lane, type LaneAccent } from '../../data/site'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../../motion/Reveal'
import { staggerChildren, popIn } from '../../motion/variants'
import blobLane from '../../assets/svg/blob-lane.svg'

/**
 * Per-lane doodle accents (Figma): each food gets its own arrangement of
 * yellow/white strokes — big arcs, side curves, or corner dashes.
 */
function LaneAccents({ variant }: { variant: LaneAccent }) {
  const stroke = { fill: 'none', strokeWidth: 5.5, strokeLinecap: 'round' } as const

  switch (variant) {
    case 'boil':
      // Long thin white arc hugging the bowl's right edge + tiny yellow tick at 12 o'clock
      return (
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute top-[10%] right-[13%] w-[24%] transition-transform duration-300 group-hover:rotate-6">
          <path d="M6 8 Q 16 2 28 3" className="stroke-sunny" {...stroke} />
          <path d="M48 6 A 60 60 0 0 1 82 92" className="stroke-white" {...stroke} />
        </svg>
      )
    case 'bowls':
      // Two concentric ")" arcs off the rim's top-right: white inner-long, yellow outer-short
      return (
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute top-[14%] right-[14%] w-[17%] transition-transform duration-300 group-hover:rotate-3">
          <path d="M52 6 A 64 64 0 0 1 76 44" className="stroke-sunny" {...stroke} />
          <path d="M24 14 A 58 58 0 0 1 48 88" className="stroke-white" {...stroke} />
        </svg>
      )
    case 'lilOnes':
      // Yellow-over-white pair at the basket's top-right + lone yellow "(" at mid-left
      return (
        <>
          <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute top-[9%] right-[11%] w-[19%] transition-transform duration-300 group-hover:rotate-6">
            <path d="M26 22 A 55 55 0 0 1 66 8" className="stroke-sunny" {...stroke} />
            <path d="M52 34 A 55 55 0 0 1 88 66" className="stroke-white" {...stroke} />
          </svg>
          <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute top-[36%] left-[7%] w-[12%] transition-transform duration-300 group-hover:-rotate-6">
            <path d="M62 6 A 58 58 0 0 0 38 78" className="stroke-sunny" {...stroke} />
          </svg>
        </>
      )
    case 'apps':
      // Two small bent dashes at the dish's top-left: yellow above, white below
      return (
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute top-[16%] left-[16%] w-[14%] transition-transform duration-300 group-hover:-rotate-6">
          <path d="M8 34 Q 22 10 52 12" className="stroke-sunny" {...stroke} />
          <path d="M14 62 Q 30 36 62 38" className="stroke-white" {...stroke} />
        </svg>
      )
  }
}

function LaneCard({ lane }: { lane: Lane }) {
  return (
    <motion.div variants={popIn}>
      <Link to={lane.to} className="group block text-center">
        <motion.div
          className="relative mx-auto aspect-[315/335] w-full"
          whileHover="hover"
          initial="rest"
          animate="rest"
        >
          {/* Darker blob backdrop */}
          <motion.img
            src={blobLane}
            alt=""
            className="absolute inset-0 size-full"
            variants={{ rest: { rotate: 0, scale: 1 }, hover: { rotate: 2, scale: 1.03 } }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          />
          {/* Food cutout — wrapper owns layout position, Framer animates inner img */}
          <div className="absolute top-[10%] left-1/2 h-[58%] w-full -translate-x-1/2">
            <motion.img
              src={lane.image}
              alt=""
              className="mx-auto h-full object-contain drop-shadow-lg"
              variants={{
                rest: { y: 0, rotate: 0, scale: 1 },
                hover: { y: -8, rotate: -3, scale: 1.07 },
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 14 }}
            />
          </div>
          {/* Signature doodles — unique per lane */}
          <LaneAccents variant={lane.accent} />
          <div className="absolute inset-x-4 bottom-[14%]">
            <span className="font-display text-2xl text-white transition-colors group-hover:text-sunny md:text-[26px]">
              {lane.label}
            </span>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}

/** "Start Your Order" — the eight-lane category grid. */
export function OrderLanes() {
  return (
    <section id="order" className="bg-brand-deep px-(--spacing-gutter) pb-24">
      <SectionHeading title="Start Your Order" subtitle="Pick a lane" />
      <div className="mx-auto mt-16 max-w-340 space-y-10">
        {laneRows.map((row, i) => (
          <Reveal
            key={i}
            variants={staggerChildren(0.09)}
            className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8"
          >
            {row.map((lane, j) => (
              <LaneCard key={`${lane.label}-${j}`} lane={lane} />
            ))}
          </Reveal>
        ))}
      </div>
    </section>
  )
}
