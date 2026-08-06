import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '../components/ui/Button'
import crabMascot from '../assets/images/crab-mascot.png'

interface PlaceholderProps {
  title: string
  blurb?: string
}

/**
 * Temporary page shell for routes that ship in later sessions.
 * Keeps the IA navigable end-to-end from day one.
 */
export default function Placeholder({
  title,
  blurb = 'This page is simmering. Check back soon.',
}: PlaceholderProps) {
  return (
    <section className="flex min-h-[80svh] flex-col items-center justify-center bg-brand-deep px-(--spacing-gutter) pt-24 text-center text-white">
      <motion.img
        src={crabMascot}
        alt=""
        className="w-36 md:w-44"
        initial={{ scale: 0, rotate: -15 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 12 }}
      />
      <h1 className="mt-8 text-display-lg uppercase">{title}</h1>
      <p className="mt-4 max-w-md text-white/85">{blurb}</p>
      <div className="mt-8 flex gap-3">
        <Button href="/">Back Home</Button>
      </div>
      <Link to="/menu" className="mt-6 text-sm font-bold text-sunny underline-offset-4 hover:underline">
        Or start an order →
      </Link>
    </section>
  )
}
