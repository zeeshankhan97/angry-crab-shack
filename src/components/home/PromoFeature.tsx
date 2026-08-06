import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion'
import { promos } from '../../data/site'
import { Button } from '../ui/Button'
import { PriceBurst } from '../ui/PriceBurst'
import { cn } from '../../lib/cn'
import tornCardWide from '../../assets/images/torn-card-wide.png'

/** Time each offer stays on screen before rotating to the next. */
const AUTO_ADVANCE_MS = 4000

/* Slide swap — direction-aware horizontal glide + fade. */
const slide: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 90 : -90 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -90 : 90, transition: { duration: 0.3, ease: 'easeIn' } }),
}

/* Card lift on hover — also the trigger that propagates "hover" to the dish. */
const cardHover: Variants = {
  rest: { y: 0 },
  hover: { y: -6, transition: { type: 'spring', stiffness: 200, damping: 18 } },
}

/* The dish reacts to the card's hover state (Framer variant propagation). */
const dishHover: Variants = {
  rest: { y: 0, x: 0, rotate: 0, scale: 1 },
  hover: { y: -14, x: 8, rotate: -6, scale: 1.07, transition: { type: 'spring', stiffness: 220, damping: 12 } },
}

function ArrowButton({
  dir,
  onClick,
}: {
  dir: 'left' | 'right'
  onClick: () => void
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={dir === 'left' ? 'Previous offer' : 'Next offer'}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl bg-brand-card text-white shadow-pop transition-colors hover:bg-brand md:size-12"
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

/**
 * Featured-offer slider that overlaps the bottom of the hero (Figma 150:2417).
 * One torn-parchment card at a time, navigated by side arrows + dots — not a
 * marquee. The dish photo overflows the left edge and animates on card hover.
 */
export function PromoFeature() {
  const reduceMotion = useReducedMotion()
  const [[index, dir], setState] = useState<[number, number]>([0, 0])
  const count = promos.length
  const promo = promos[index]

  const paginate = (next: number) => {
    const wrapped = (next + count) % count
    setState([wrapped, next > index ? 1 : -1])
  }

  // Auto-rotate to the next offer; any manual interaction resets the clock.
  useEffect(() => {
    if (reduceMotion) return
    const id = setInterval(() => paginate(index + 1), AUTO_ADVANCE_MS)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, reduceMotion])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured offers"
      className="relative z-10 bg-brand-deep"
    >
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 md:gap-12">
        <ArrowButton dir="left" onClick={() => paginate(index - 1)} />

        {/* Card viewport — Figma proportions (561×313). Aspect-ratio reserves
            height so the swap never collapses the layout (scroll jump). */}
        <div className="relative mx-auto aspect-[561/313] min-w-0 max-w-[620px] flex-1" aria-live="polite">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={index}
              custom={dir}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0"
            >
              {/* Hover controller (separate from the slide transition) */}
              <motion.div
                initial="rest"
                animate="rest"
                whileHover={reduceMotion ? undefined : 'hover'}
                variants={cardHover}
                className="relative size-full"
              >
                {/* Parchment card — stretched to the Figma's wider ratio, with drop shadow */}
                <img
                  src={tornCardWide}
                  alt=""
                  className="pointer-events-none block size-full select-none drop-shadow-[0_16px_24px_rgb(0_0_0/0.3)]"
                />

                {/* Text block — tight heading/paragraph rhythm, generous gap before the button */}
                <div className="absolute inset-y-0 right-[7%] left-[38%] flex flex-col items-center justify-center text-center">
                  <p className="font-sans text-[11px] text-ink/75 sm:text-base">{promo.kicker}</p>
                  <h3 className="mt-1 font-display text-2xl leading-none text-ink sm:mt-1.5 sm:text-4xl md:text-[44px]">
                    {promo.title}
                  </h3>
                  <p className="mt-1 font-sans text-[11px] text-ink/75 sm:mt-1.5 sm:text-base md:text-lg">
                    {promo.subtitle}
                  </p>
                  <Button variant="outline" href={promo.to} className="mt-3 scale-75 sm:mt-6 sm:scale-90 md:mt-7 md:scale-100">
                    {promo.cta}
                  </Button>
                </div>

                {/* Dish photo — top-view bowl overflowing the left edge.
                    Positioning lives on the wrapper; Framer only animates the
                    inner img (they'd otherwise fight over `transform`). */}
                <div className="absolute top-1/2 left-[-8%] w-[40%] max-w-[290px] -translate-y-1/2">
                  <motion.img
                    src={promo.image}
                    alt={promo.imageAlt}
                    variants={dishHover}
                    className="aspect-square w-full object-contain drop-shadow-[0_12px_20px_rgb(0_0_0/0.4)]"
                  />
                </div>

                {/* Price starburst — tucked onto the top-right torn corner */}
                <div className="absolute -top-6 right-[-1%] origin-top-right scale-[0.62] sm:-top-8 sm:scale-90 md:-top-10 md:right-[-2%] md:scale-100">
                  <PriceBurst kicker={promo.priceKicker} price={promo.price} />
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        <ArrowButton dir="right" onClick={() => paginate(index + 1)} />
      </div>

      {/* Dots */}
      <div className="mt-6 flex items-center justify-center gap-2.5">
        {promos.map((p, i) => (
          <button
            key={p.title}
            type="button"
            onClick={() => setState([i, i > index ? 1 : -1])}
            aria-label={`Show offer ${i + 1}: ${p.title}`}
            aria-current={i === index}
            className={cn(
              'h-2.5 cursor-pointer rounded-full transition-all duration-300',
              i === index ? 'w-8 bg-white' : 'w-2.5 bg-brand-card hover:bg-brand-card/70',
            )}
          />
        ))}
      </div>
    </section>
  )
}
