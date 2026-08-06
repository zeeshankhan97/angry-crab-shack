import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { footer } from '../../data/site'
import { Button } from '../ui/Button'
import { Reveal } from '../../motion/Reveal'
import { fadeUp, staggerChildren } from '../../motion/variants'
import { motion } from 'framer-motion'
import crabCrawl from '../../assets/images/crab-crawl.png'
import instagram from '../../assets/svg/instagram.svg'
import facebook from '../../assets/svg/facebook.svg'
import youtube from '../../assets/svg/youtube.svg'

const socials = [
  { icon: instagram, label: 'Instagram', href: 'https://instagram.com/angrycrabshack' },
  { icon: facebook, label: 'Facebook', href: 'https://facebook.com/angrycrabshack' },
  { icon: youtube, label: 'YouTube', href: 'https://youtube.com/@angrycrabshack' },
]

function XIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5 fill-ink" aria-hidden="true">
      <path d="M11.9 8.6 18.4 1h-1.5l-5.7 6.6L6.6 1H1.4l6.8 9.9L1.4 19h1.5l6-6.9 4.7 6.9h5.2l-7-10.4zm-2.1 2.4-.7-1L3.5 2.2h2.4l4.4 6.4.7 1 5.8 8.3h-2.4l-4.6-6.9z" />
    </svg>
  )
}

/**
 * Reveal footer (shutter effect): the footer is fixed behind the page at the
 * bottom; a same-height spacer sits in normal flow, so as the last section
 * scrolls up and away, the footer is revealed underneath it.
 */
export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    const el = footerRef.current
    if (!el) return
    const measure = () => setHeight(el.offsetHeight)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <>
      {/* Flow spacer — reserves scroll room equal to the fixed footer */}
      <div style={{ height }} aria-hidden="true" />
      <footer ref={footerRef} className="fixed inset-x-0 bottom-0 z-0 overflow-hidden bg-white">
      <div className="relative mx-auto max-w-330 px-(--spacing-gutter) pt-14 pb-10">
        <Reveal
          variants={staggerChildren(0.08)}
          className="grid gap-12 lg:grid-cols-[1fr_minmax(28rem,auto)]"
        >
          {/* Link columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {footer.columns.map((col) => (
              <motion.nav key={col.title} variants={fadeUp} aria-label={col.title}>
                <h3 className="font-display text-xl text-ink">{col.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="font-sans text-sm text-ink-soft transition-colors hover:text-brand"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.nav>
            ))}
          </div>

          {/* Franchise CTA */}
          <motion.div
            variants={fadeUp}
            className="h-fit rounded-lg border border-dashed border-brand p-7"
          >
            <h3 className="font-display text-2xl text-ink">{footer.franchise.title}</h3>
            <p className="mt-1.5 max-w-100 font-sans text-sm font-bold text-ink">
              {footer.franchise.body}
            </p>
            <Button href={footer.franchise.to} className="mt-5">
              {footer.franchise.cta}
            </Button>
          </motion.div>
        </Reveal>

        {/* Fork-wielding crab — page-centered between the link columns and the
            legal row, legs cropped by the footer's bottom edge, idling gently */}
        <motion.div
          className="pointer-events-none absolute -bottom-28 left-1/2 z-0 w-[420px] max-w-[80vw] -translate-x-1/2 md:-bottom-44 md:w-[680px]"
          initial={{ y: 120, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 80, damping: 16 }}
        >
          <motion.img
            src={crabCrawl}
            alt=""
            className="w-full"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        {/* Spacer where the crab lives, then socials right-aligned above the legal row */}
        <div className="mt-4 flex min-h-40 items-end justify-end md:min-h-56">
          <ul className="relative z-10 flex gap-4">
            {socials.map((s) => (
              <li key={s.label}>
                <motion.a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid size-9 place-items-center rounded-full bg-sunny"
                  whileHover={{ scale: 1.15, rotate: 8 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <img src={s.icon} alt="" className="size-5" />
                </motion.a>
              </li>
            ))}
            <li>
              <motion.a
                href="https://x.com/angrycrabshack"
                target="_blank"
                rel="noreferrer"
                aria-label="X (Twitter)"
                className="grid size-9 place-items-center rounded-full bg-sunny"
                whileHover={{ scale: 1.15, rotate: 8 }}
                whileTap={{ scale: 0.9 }}
              >
                <XIcon />
              </motion.a>
            </li>
          </ul>
        </div>

        {/* Legal — no divider line; the cropped crab shares this row */}
        <div className="relative mt-10 flex flex-col justify-between gap-4 pt-6 sm:flex-row">
          <ul className="flex flex-wrap gap-x-10 gap-y-2">
            {footer.legal.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="font-sans text-sm text-ink-soft hover:text-brand">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="font-sans text-sm text-ink-soft">{footer.copyright}</p>
        </div>
      </div>
      </footer>
    </>
  )
}
