import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import tornCard from '../../assets/svg/torn-card.svg'
import tornPhoto from '../../assets/svg/torn-photo.svg'

type TornShape = 'card' | 'photo'

const shapeUrl: Record<TornShape, string> = {
  card: tornCard,
  photo: tornPhoto,
}

interface TornCardProps {
  children: ReactNode
  shape?: TornShape
  className?: string
  contentClassName?: string
  /** Offset of the orange paper shadow behind the card, px. */
  shadowOffset?: number
  shadow?: boolean
  style?: CSSProperties
}

/**
 * Torn-parchment surface. The Figma torn-paper vector is applied as a CSS
 * mask on two stacked layers: an offset "paper shadow" and the parchment
 * fill. Content flows normally, so the card grows with its children while
 * the ragged silhouette stretches to fit.
 */
export function TornCard({
  children,
  shape = 'card',
  className,
  contentClassName,
  shadowOffset = 9,
  shadow = true,
  style,
}: TornCardProps) {
  const mask: CSSProperties = {
    /* Quotes matter: Vite inlines small SVGs as data: URIs, which are
       invalid inside url() unless quoted. */
    maskImage: `url("${shapeUrl[shape]}")`,
    WebkitMaskImage: `url("${shapeUrl[shape]}")`,
    maskSize: '100% 100%',
    WebkitMaskSize: '100% 100%',
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
  }

  return (
    <div className={cn('relative', className)} style={style}>
      {shadow && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-parchment-shadow"
          style={{ ...mask, transform: `translate(${shadowOffset}px, ${shadowOffset}px)` }}
        />
      )}
      <div className="absolute inset-0 bg-parchment" style={mask} />
      <div className={cn('relative', contentClassName)}>{children}</div>
    </div>
  )
}
