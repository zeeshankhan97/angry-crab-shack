import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { angryClub } from '../../data/site'
import crabCrawl from '../../assets/images/crab-crawl.png'

gsap.registerPlugin(ScrollTrigger)

/** String geometry — start knot sits on the claw, end meets the banner. */
function stringPath(sy: number, ey: number, t: number) {
  // Traveling wave along the tail so the rope ripples as it's dragged
  const w1 = Math.sin(t * 3.2) * 6
  const w2 = Math.sin(t * 3.2 + 1.7) * 8
  const w3 = Math.sin(t * 3.2 + 3.2) * 5
  return [
    // start up on the claw tip, then a full loop cinched around the pincer
    `M 30 ${sy - 26}`,
    `C 54 ${sy - 24}, 60 ${sy - 2}, 44 ${sy + 8}`,
    `C 30 ${sy + 16}, 12 ${sy + 8}, 16 ${sy - 6}`,
    `C 19 ${sy - 17}, 34 ${sy - 20}, 40 ${sy - 8}`,
    // tail: waving line out to the banner
    `C 74 ${sy + 6 + w1}, 104 ${sy - 8 + w2}, 142 ${ey + 2 + w3}`,
    `S 196 ${ey - 6 + w1}, 214 ${ey}`,
  ].join(' ')
}

const START_Y = 46
const END_Y = 34

/**
 * Scroll-driven interstitial: the fork-wielding crab scuttles right-to-left,
 * towing the Angry Club banner on a dashed string knotted around its claw.
 *
 * One GSAP ticker drives crab bob, banner float, and the string's endpoints
 * from the same clock, so claw, rope, and banner move as a connected chain —
 * and the rope's wave shape ripples over time. Scroll scrubs the traverse.
 */
export function AngryClubCrawl() {
  const sectionRef = useRef<HTMLElement>(null)
  const walkerRef = useRef<HTMLDivElement>(null)
  const crabRef = useRef<HTMLImageElement>(null)
  const bannerRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const walker = walkerRef.current
    const crab = crabRef.current
    const banner = bannerRef.current
    const path = pathRef.current
    if (!section || !walker || !crab || !banner || !path) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    /* One clock, three dancers — the claw leads, string and banner follow. */
    const tick = () => {
      const t = gsap.ticker.time
      // Crab: quick scuttle (bob + rock + side-step)
      const crabDy = Math.sin(t * 13) * -5
      const crabRot = Math.sin(t * 6.5) * 3
      const crabDx = Math.sin(t * 6.5) * -3
      crab.style.transform = `translate(${crabDx}px, ${crabDy}px) rotate(${crabRot}deg)`
      // Banner: slow polite float
      const bannerDy = Math.sin(t * 2.6) * -6
      const bannerRot = Math.sin(t * 2.6 + 0.6) * 1.3
      banner.style.transform = `translate(0, ${bannerDy}px) rotate(${bannerRot}deg)`
      // String: knot follows the claw, tail end follows the banner, wave ripples
      path.setAttribute('d', stringPath(START_Y + crabDy, END_Y + bannerDy, t))
    }
    gsap.ticker.add(tick)

    const tween = gsap.fromTo(
      walker,
      { x: () => window.innerWidth },
      {
        x: () => -(walker.offsetWidth + 120),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          invalidateOnRefresh: true,
        },
      },
    )

    return () => {
      gsap.ticker.remove(tick)
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="Join the Angry Club — 10% off plus free crab dip on your birthday"
      className="relative my-[150px] overflow-hidden bg-brand-deep py-10"
    >
      {/* The caravan: crab → knotted string → banner. GSAP owns this x. */}
      <div ref={walkerRef} className="flex w-max items-center will-change-transform motion-reduce:mx-auto">
        <img
          ref={crabRef}
          src={crabCrawl}
          alt=""
          className="z-20 w-44 shrink-0 drop-shadow-[0_10px_16px_rgb(0_0_0/0.35)] md:w-56"
        />

        {/* Dashed tow-string: knotted around the rear claw, rippling tail */}
        <svg
          viewBox="0 0 220 100"
          aria-hidden="true"
          className="z-10 -ml-24 mt-12 w-32 shrink-0 text-white md:-ml-27 md:w-44"
          fill="none"
        >
          <path
            ref={pathRef}
            d={stringPath(START_Y, END_Y, 0)}
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="8 9"
          />
        </svg>

        {/* Banner — floats on the shared clock, tethered to the string's end */}
        <div
          ref={bannerRef}
          className="mt-4 shrink-0 rounded-2xl bg-sunny px-6 py-3 shadow-[0_10px_20px_rgb(0_0_0/0.3)] md:px-8 md:py-3.5"
        >
          <p className="font-sans text-sm font-bold whitespace-nowrap text-ink md:text-lg">
            {angryClub.banner}
          </p>
        </div>
      </div>
    </section>
  )
}
