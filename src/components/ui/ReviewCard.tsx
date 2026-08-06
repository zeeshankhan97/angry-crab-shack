import { TornCard } from './TornCard'
import googleIcon from '../../assets/svg/google.svg'

interface ReviewCardProps {
  quote: string
  location: string
  stars?: number
  className?: string
}

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="size-8 fill-sunny" aria-hidden="true">
      <path d="m12 17.27 4.15 2.51c.76.46 1.69-.22 1.49-1.08l-1.1-4.72 3.67-3.18c.67-.58.31-1.68-.57-1.75l-4.83-.41-1.89-4.46c-.34-.81-1.5-.81-1.84 0L9.19 8.63l-4.83.41c-.88.07-1.24 1.17-.57 1.75l3.67 3.18-1.1 4.72c-.2.86.73 1.54 1.49 1.08z" />
    </svg>
  )
}

/** Google review on a torn-parchment card. */
export function ReviewCard({ quote, location, stars = 5, className }: ReviewCardProps) {
  return (
    <TornCard className={className} contentClassName="flex min-h-90 flex-col gap-6 p-12">
      <img src={googleIcon} alt="Google review" className="size-7" />
      <blockquote className="text-[16px] leading-relaxed font-bold text-[#1a1210]">
        {quote}
      </blockquote>
      <div className="mt-auto">
        <div className="flex gap-0.5" role="img" aria-label={`${stars} out of 5 stars`}>
          {Array.from({ length: stars }, (_, i) => (
            <Star key={i} />
          ))}
        </div>
        <div className="mt-2.5 font-sans text-lg font-bold text-[#1a1210]">{location}</div>
      </div>
    </TornCard>
  )
}
