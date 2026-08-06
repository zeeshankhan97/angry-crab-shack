import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { laneRows, type Lane } from '../../data/site'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../../motion/Reveal'
import { staggerChildren, popIn } from '../../motion/variants'
import blobLane from '../../assets/svg/blob-lane.svg'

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
          {/* Food image — wrapper owns layout position, Framer animates inner img */}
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
