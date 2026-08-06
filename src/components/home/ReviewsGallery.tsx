import { useEffect, useRef } from 'react'
import { motion, type Variants } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { reviews, collage } from '../../data/site'
import { ReviewCard } from '../ui/ReviewCard'
import { Button } from '../ui/Button'
import { Marquee } from '../../motion/Marquee'
import crabCrawl from '../../assets/images/crab-crawl.png'

gsap.registerPlugin(ScrollTrigger)

/* Diagonal zig-zag offsets for the four cards (desktop only). */
const cardOffset = ['sm:mt-0', 'sm:mt-32', 'sm:mt-4', 'sm:mt-24']

/* Cards fly in from far off their column's outer edge. */
const flyIn = (fromLeft: boolean): Variants => ({
  hidden: { opacity: 0, x: fromLeft ? -280 : 280 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 70, damping: 17 } },
})

/** Straight photo tile — no frame, just the image with soft corners. */
function Polaroid({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="w-72 shrink-0 md:w-80">
      <img src={src} alt={alt} className="aspect-[4/3] w-full rounded-md object-cover shadow-pop" />
    </figure>
  )
}

/* Every row carries all eight photos so the loop never shows empty space,
   even on ultra-wide screens; row B runs the deck in reverse order. */
const rowA = collage
const rowB = [...collage].reverse()

/**
 * Reviews + guest gallery as one scroll experience.
 * The fork-wielding crab starts mid-size at the top, grows as it walks down,
 * and parks (dance paused) standing on the top edge of the photo strip —
 * a single clean, straight, edge-to-edge marquee row.
 */
export function ReviewsGallery() {
  const rootRef = useRef<HTMLElement>(null)
  const crabRef = useRef<HTMLDivElement>(null)
  const crabImgRef = useRef<HTMLImageElement>(null)
  const reviewsRef = useRef<HTMLDivElement>(null)
  const galleryRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const crab = crabRef.current
    const crabImg = crabImgRef.current
    const gallery = galleryRef.current
    const reviewsBlock = reviewsRef.current
    if (!crab || !crabImg || !gallery || !reviewsBlock) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        crab,
        { y: 0, scale: 0.85 },
        {
          // Land with feet resting ON the first photo row (origin is bottom,
          // so y positions the feet). The strip starts at gallery.offsetTop
          // plus its top padding (pt-12 = 48px); overlap 36px into the photos
          // so the crab clearly stands on them, stopped by the images.
          // (+66 = 36px intended overlap + ~30px transparent padding baked
          // into the bottom of the crab PNG)
          y: () => gallery.offsetTop + 48 - 24 - crab.offsetHeight + 66,
          scale: 2,
          ease: 'none',
          scrollTrigger: {
            trigger: reviewsBlock,
            start: 'top 70%',
            endTrigger: gallery,
            end: 'top 60%',
            scrub: 1,
            invalidateOnRefresh: true,
            // Stop the walk-dance once the crab has landed; resume if it walks again
            onUpdate: (self) => {
              crabImg.style.animationPlayState = self.progress >= 0.98 ? 'paused' : 'running'
            },
          },
        },
      )
    }, rootRef)

    // Re-measure once everything (fonts/images) has loaded — stale offsets
    // were making the crab stop short of the strip.
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)

    return () => {
      window.removeEventListener('load', onLoad)
      ctx.revert()
    }
  }, [])

  return (
    <section ref={rootRef} aria-label="Guest reviews and photos" className="relative overflow-hidden bg-brand-deep">
      {/* Scroll-driven crab — grows from feet up (origin bottom) as it descends */}
      <div
        ref={crabRef}
        className="pointer-events-none absolute top-6 left-1/2 z-30 w-40 -translate-x-1/2 origin-bottom will-change-transform md:w-52"
      >
        <img
          ref={crabImgRef}
          src={crabCrawl}
          alt=""
          className="animate-crab-walk w-full drop-shadow-[0_12px_20px_rgb(0_0_0/0.4)]"
        />
      </div>

      {/* Reviews */}
      <div ref={reviewsRef} className="px-(--spacing-gutter) pt-44 pb-16 md:pt-52">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-x-16 gap-y-10 sm:grid-cols-2">
          {reviews.map((review, i) => {
            const fromLeft = i % 2 === 0
            return (
              <motion.div
                key={i}
                className={cardOffset[i % cardOffset.length]}
                variants={flyIn(fromLeft)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.35 }}
              >
                <ReviewCard quote={review.quote} location={review.location} />
              </motion.div>
            )
          })}
        </div>

        {/* Secondary CTA — bottom-right */}
        <div className="mx-auto mt-12 flex max-w-5xl justify-center sm:justify-end">
          <Button variant="outlineLight" size="lg" href="/reviews">
            View All Reviews
          </Button>
        </div>
      </div>

      {/* Guest photos — two straight, edge-to-edge rows running opposite ways */}
      <div ref={galleryRef} className="space-y-5 pt-12 pb-24">
        <Marquee duration={32} gap="1.25rem" label="Guest photos">
          {rowA.map((p, i) => (
            <Polaroid key={i} src={p.src} alt={p.alt} />
          ))}
        </Marquee>
        <Marquee duration={40} gap="1.25rem" reverse label="More guest photos">
          {rowB.map((p, i) => (
            <Polaroid key={i} src={p.src} alt={p.alt} />
          ))}
        </Marquee>
      </div>
    </section>
  )
}
