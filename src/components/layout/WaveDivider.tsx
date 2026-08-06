import { cn } from '../../lib/cn'
import crabCrawl from '../../assets/images/crab-crawl.png'

interface WaveDividerProps {
  className?: string
  /** Show the crab train marching along the wave crest (off by default). */
  crab?: boolean
}

const WAVE = 'M0,70 C160,130 340,20 540,55 C740,90 900,140 1080,95 C1240,55 1360,45 1440,80'

/* A continuous train: N crabs spread evenly around the loop. */
const CRAB_COUNT = 16
const LOOP_SECONDS = 70

/**
 * Red-to-white wave transition with the signature yellow crest line and a
 * continuous train of little crabs scuttling left-to-right along the crest —
 * same walk-wobble as the banner crab. animateMotion drives each crab along
 * the path (so they track the stretched curve at any width); the wobble runs
 * on the image inside each motion group.
 */
export function WaveDivider({ className, crab = false }: WaveDividerProps) {
  return (
    <div className={cn('relative', className)} aria-hidden="true">
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="block h-24 w-full overflow-visible md:h-38"
      >
        {/* White under the crest — hands off cleanly to the white footer
            (main's red bg would otherwise show here) */}
        <path d={`${WAVE} L1440,160 L0,160 Z`} className="fill-white" />
        {/* Red cap above the wave */}
        <path d={`${WAVE} L1440,0 L0,0 Z`} className="fill-brand-deep" />
        {/* Yellow crest */}
        <path d={WAVE} className="fill-none stroke-wave" strokeWidth="13" strokeLinecap="round" />

        {/* Crab train riding the crest, nose to tail */}
        {crab &&
          Array.from({ length: CRAB_COUNT }, (_, i) => (
            <g key={i} className="motion-reduce:hidden">
              <image
                href={crabCrawl}
                width="104"
                height="69"
                x="-52"
                y="-70"
                className="animate-crab-walk"
                style={{
                  transformBox: 'fill-box',
                  transformOrigin: 'center bottom',
                  animationDelay: `${i * -0.13}s`,
                }}
              />
              <animateMotion
                dur={`${LOOP_SECONDS}s`}
                repeatCount="indefinite"
                begin={`${-(i * LOOP_SECONDS) / CRAB_COUNT}s`}
                path={WAVE}
              />
            </g>
          ))}
      </svg>
    </div>
  )
}
