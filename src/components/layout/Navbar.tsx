import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { nav, aboutMenu, location as loc } from '../../data/site'
import { Button } from '../ui/Button'
import { cn } from '../../lib/cn'
import acsLogo from '../../assets/images/nav-logo.png'

function Chevron({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 6" className={cn('size-2.5 fill-none stroke-current stroke-2 transition-transform duration-200', className)} aria-hidden="true">
      <path d="M1 1l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LocationPin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cn('size-5 fill-none stroke-[1.6]', className)} aria-hidden="true">
      <path d="M10 18s-6-5.2-6-9.5A6 6 0 0 1 16 8.5C16 12.8 10 18 10 18z" strokeLinejoin="round" />
      <circle cx="10" cy="8.5" r="2.2" />
    </svg>
  )
}

/* Nav link with sliding brand underline on hover. */
const navLinkClasses = (isActive: boolean) =>
  cn(
    'group/link relative flex items-center gap-1.5 py-2 font-sans text-sm font-bold tracking-wide text-ink uppercase transition-colors hover:text-brand',
    'after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-brand after:transition-transform after:duration-300 hover:after:scale-x-100',
    isActive && 'text-brand after:scale-x-100',
  )

/**
 * Fixed white navbar (Figma 150:2672) with themed About Us dropdown.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.1 }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 bg-white text-ink transition-shadow duration-300',
        scrolled ? 'shadow-[0_4px_20px_rgb(0_0_0/0.10)]' : 'shadow-[0_1px_0_0_rgb(0_0_0/0.06)]',
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-sunny focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>

      <nav className="mx-auto flex h-16 max-w-360 items-center gap-6 px-(--spacing-gutter)" aria-label="Primary">
        <Link to="/" className="shrink-0" aria-label="Angry Crab Shack home">
          <img src={acsLogo} alt="Angry Crab Shack" className="h-9 w-auto object-contain md:h-11" />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-6 lg:flex xl:gap-7">
          {nav.map((item) => {
            const hasDropdown = 'hasDropdown' in item && item.hasDropdown
            if (!hasDropdown) {
              return (
                <li key={item.label}>
                  <NavLink to={item.to} className={({ isActive }) => navLinkClasses(isActive)}>
                    {item.label}
                  </NavLink>
                </li>
              )
            }
            return (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => setAboutOpen(true)}
                onMouseLeave={() => setAboutOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={aboutOpen}
                  aria-haspopup="menu"
                  onClick={() => setAboutOpen((v) => !v)}
                  className={cn(navLinkClasses(false), 'cursor-pointer', aboutOpen && 'text-brand')}
                >
                  {item.label}
                  <Chevron className={aboutOpen ? 'rotate-180' : ''} />
                </button>

                {/* Themed dropdown: parchment panel, sunny frame, torn-paper vibe */}
                <AnimatePresence>
                  {aboutOpen && (
                    <motion.ul
                      role="menu"
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute top-full left-0 mt-2 w-52 rounded-2xl border-2 border-sunny bg-parchment-soft p-2 shadow-pop"
                    >
                      {aboutMenu.map((sub) => (
                        <li key={sub.label} role="none">
                          <NavLink
                            role="menuitem"
                            to={sub.to}
                            onClick={() => setAboutOpen(false)}
                            className="group/item flex items-center justify-between rounded-lg px-4 py-2.5 font-sans text-sm font-bold text-ink transition-colors hover:bg-sunny/25 hover:text-brand"
                          >
                            {sub.label}
                            <span
                              aria-hidden="true"
                              className="translate-x-1 text-brand opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                            >
                              →
                            </span>
                          </NavLink>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>

        <div className="ml-auto hidden items-center gap-3 md:flex">
          <button
            type="button"
            className="flex h-10 cursor-pointer items-center gap-2 rounded-full border border-ink/15 bg-white px-4 text-ink transition-colors hover:border-sunny hover:bg-parchment-soft"
          >
            <LocationPin className="stroke-brand" />
            <span className="font-sans text-xs tracking-wide">
              <span className="font-bold uppercase">{loc.name}</span>
              <span className="text-ink-soft"> · {loc.status}</span>
            </span>
            <Chevron className="text-ink-soft" />
          </button>
          <Button href="/menu" size="md">
            Order Now
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="ml-auto grid size-10 cursor-pointer place-items-center lg:hidden"
        >
          <div className="space-y-1.5">
            <motion.span animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className="block h-0.5 w-6 bg-ink" />
            <motion.span animate={open ? { opacity: 0 } : { opacity: 1 }} className="block h-0.5 w-6 bg-ink" />
            <motion.span animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className="block h-0.5 w-6 bg-ink" />
          </div>
        </button>
      </nav>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ink/10 bg-white lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-(--spacing-gutter) pt-2 pb-6">
              {nav.map((item) => (
                <li key={item.label}>
                  <NavLink
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-sans text-base font-bold tracking-wide text-ink uppercase hover:text-brand"
                  >
                    {item.label}
                  </NavLink>
                  {'hasDropdown' in item && item.hasDropdown && (
                    <ul className="mb-2 ml-4 border-l-2 border-sunny pl-4">
                      {aboutMenu.slice(1).map((sub) => (
                        <li key={sub.label}>
                          <NavLink
                            to={sub.to}
                            onClick={() => setOpen(false)}
                            className="block py-2 font-sans text-sm font-bold text-ink-soft hover:text-brand"
                          >
                            {sub.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li className="mt-3">
                <Button href="/menu" className="w-full">
                  Order Now
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
