import { motion } from 'framer-motion'
import { hero } from '../../data/site'
import { Button } from '../ui/Button'
import { fadeUp, staggerChildren } from '../../motion/variants'
import heroImage from '../../assets/images/hero-restaurant.jpg'
import heroVideo from '../../assets/video/hero-video.mp4'

/**
 * Full-bleed hero. Sits behind the fixed white navbar (top strip of the photo
 * is covered by the opaque nav). The photo darkens toward the bottom into
 * brand-deep so the offer slider below can overlap seamlessly.
 */
export function Hero() {
  return (
    <section className="relative flex min-h-[68svh] items-end justify-center overflow-hidden bg-brand-deep">
      {/* Background video — always playing, looped, muted (autoplay policy).
          The old photo doubles as poster while the video buffers. */}
      <video
        className="pointer-events-none absolute inset-0 size-full object-cover"
        src={heroVideo}
        poster={heroImage}
        autoPlay
        muted
        loop
        playsInline
        aria-label="A packed Angry Crab Shack dining room mid-boil"
      />
      {/* Scrims: readable text + a shorter, lighter blend into the red canvas */}
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-b from-transparent via-brand-deep/25 via-55% to-brand-deep" />

      {/* Content anchored toward the bottom, clear of the offer card below */}
      <motion.div
        className="relative mx-auto max-w-3xl px-(--spacing-gutter) pt-32 pb-24 text-center text-white"
        variants={staggerChildren(0.15, 0.3)}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={fadeUp}
          className="text-display-xl uppercase [text-shadow:0_4px_10px_rgb(0_0_0/0.55),0_16px_36px_rgb(0_0_0/0.4)]"
        >
          {hero.title}
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="mt-5 text-lg text-white/95 [text-shadow:0_2px_8px_rgb(0_0_0/0.6)] md:text-xl"
        >
          {hero.subtitle}
        </motion.p>
        <motion.div variants={fadeUp} className="mt-9">
          <Button href="/menu" size="lg">
            {hero.cta}
          </Button>
        </motion.div>
      </motion.div>
    </section>
  )
}
