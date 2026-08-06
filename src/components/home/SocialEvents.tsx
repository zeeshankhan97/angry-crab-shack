import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { events, type EventCardData } from '../../data/site'
import { SectionHeading } from '../ui/SectionHeading'
import { Button } from '../ui/Button'
import { SliderArrow } from '../ui/SliderArrow'
import tornCardWide from '../../assets/images/torn-card-wide.png'
import tornPhoto from '../../assets/svg/torn-photo.svg'

const GAP = 40 // px between slides
const COUNT = events.cards.length

const tornPhotoMask = {
  maskImage: `url("${tornPhoto}")`,
  WebkitMaskImage: `url("${tornPhoto}")`,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
} as const

function EventCard({ card }: { card: EventCardData }) {
  return (
    <div className="relative">
      {/* Board artwork sizes the card (same asset as the offer card) */}
      <img
        src={tornCardWide}
        alt=""
        className="pointer-events-none block w-full select-none drop-shadow-[0_16px_26px_rgb(0_0_0/0.3)]"
      />

      {/* Text — clear of the torn left edge */}
      <div className="absolute inset-y-[14%] left-[13%] flex w-[34%] flex-col justify-center">
        <h3 className="text-display-md text-ink">{card.title}</h3>
        <p className="mt-2 font-sans text-xs leading-relaxed text-ink/75 sm:mt-3 sm:text-sm md:text-base">
          {card.body}
        </p>
        <div>
          <Button href={card.to} className="mt-4 scale-90 sm:mt-6 sm:scale-100">
            {card.cta}
          </Button>
        </div>
      </div>

      {/* Photo in a torn parchment frame (Figma treatment) */}
      <div className="absolute inset-y-[10%] right-[6%] w-[40%]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-parchment-soft to-parchment-shadow"
          style={tornPhotoMask}
        />
        <img
          src={card.image}
          alt={card.imageAlt}
          className="absolute inset-[7%] size-[86%] object-cover"
          style={tornPhotoMask}
        />
      </div>
    </div>
  )
}

/**
 * "Got A Crowd?" — infinite center-mode slider on the torn board artwork.
 * Slides are tripled so the active card is always centered with neighbours
 * peeking on BOTH sides; after each move we silently snap back into the
 * middle copy, so the loop never runs out of cards.
 */
export function SocialEvents() {
  const [pos, setPos] = useState(COUNT) // start in the middle copy
  const [instant, setInstant] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const slideRef = useRef<HTMLDivElement>(null)
  const [x, setX] = useState(0)

  const slides = [...events.cards, ...events.cards, ...events.cards]
  const activeIndex = ((pos % COUNT) + COUNT) % COUNT

  const paginate = (dir: number) => {
    setInstant(false)
    setPos((p) => p + dir)
  }

  // After drifting into an outer copy, snap back to the middle one unseen.
  useEffect(() => {
    if (pos >= COUNT * 2 || pos < COUNT) {
      const t = setTimeout(() => {
        setInstant(true)
        setPos((p) => (p >= COUNT * 2 ? p - COUNT : p + COUNT))
      }, 600)
      return () => clearTimeout(t)
    }
  }, [pos])

  useEffect(() => {
    const measure = () => {
      const vp = viewportRef.current
      const slide = slideRef.current
      if (!vp || !slide) return
      setX((vp.offsetWidth - slide.offsetWidth) / 2 - pos * (slide.offsetWidth + GAP))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [pos])

  return (
    <section ref={sectionRef} aria-label="Events and catering" className="overflow-hidden bg-brand-deep pt-10 pb-28">
      <SectionHeading title={events.title} subtitle={events.subtitle} className="px-(--spacing-gutter)" />

      {/* Full-bleed viewport so neighbours peek at both screen edges */}
      <div ref={viewportRef} className="mt-14 w-full">
        <motion.div
          className="flex items-center"
          style={{ gap: GAP }}
          animate={{ x }}
          transition={instant ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 20 }}
        >
          {slides.map((card, i) => (
            <div
              key={`${card.title}-${i}`}
              ref={i === 0 ? slideRef : undefined}
              className="w-[88vw] max-w-[880px] shrink-0"
              aria-hidden={i !== pos}
            >
              <EventCard card={card} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Arrows + dots centered below the card */}
      <div className="mt-10 flex items-center justify-center gap-5">
        <SliderArrow dir="left" onClick={() => paginate(-1)} />
        <div className="flex items-center gap-2.5">
          {events.cards.map((c, i) => (
            <button
              key={c.title}
              type="button"
              onClick={() => {
                setInstant(false)
                setPos(COUNT + i)
              }}
              aria-label={`Show ${c.title}`}
              aria-current={i === activeIndex}
              className={
                'h-2.5 cursor-pointer rounded-full transition-all duration-300 ' +
                (i === activeIndex ? 'w-7 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/70')
              }
            />
          ))}
        </div>
        <SliderArrow dir="right" onClick={() => paginate(1)} />
      </div>
    </section>
  )
}
