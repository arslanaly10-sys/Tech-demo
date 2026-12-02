import { useId } from 'react'
import { LETTERS, PIXELS, SPARKS } from './logoData'

/*
 * Sumeratech animated logo, rebuilt from the supplied Sumeratech_Animated_Logo.html:
 * a pixel cloche that assembles on a gold plate, then the SUMERATECH wordmark
 * draws itself stroke by stroke. Styles and keyframes live in index.css (.stl-*).
 *
 * Variants (same artwork, different crop):
 * - full:       icon + wordmark + both taglines
 * - lockup:     icon + wordmark + first tagline (hero)
 * - horizontal: icon + wordmark (navbar, footer)
 * - mark:       icon only
 */

type Variant = 'full' | 'lockup' | 'horizontal' | 'mark'

const VIEWBOX: Record<Variant, string> = {
  // Wider than the original 700 so the second tagline is not clipped.
  full: '20 40 760 160',
  // Icon + wordmark + first tagline only (the hero, where the second line would be too small to read).
  lockup: '20 40 650 125',
  horizontal: '30 56 640 136',
  mark: '30 56 182 136',
}

interface Props {
  variant?: Variant
  className?: string
  /** Rising gold sparks (an infinite loop). Off in the navbar to keep it calm. */
  sparks?: boolean
  /** Soft gold halo behind the icon. Reads as a disc at small sizes, so off there. */
  glow?: boolean
  /** Play the build-up animation; false renders the finished logo instantly. */
  animate?: boolean
  tagline?: string
  subline?: string
  title?: string
}

export function AnimatedLogo({ variant = 'horizontal', className, sparks = true, glow = true, animate = true, tagline, subline, title = 'Sumeratech' }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const id = (n: string) => `${uid}-${n}`
  const showText = variant !== 'mark'
  const showTaglines = variant === 'full' || variant === 'lockup'

  return (
    <svg
      viewBox={VIEWBOX[variant]}
      className={`stl ${animate ? '' : 'stl-static'} ${className ?? ''}`}
      {...(title
        ? { role: 'img', 'aria-label': showTaglines && tagline ? `${title}, ${tagline}` : title }
        : { 'aria-hidden': true })}
    >
      <defs>
        <linearGradient id={id('g')} gradientUnits="userSpaceOnUse" x1="-80" y1="-90" x2="80" y2="10">
          <stop offset="0" stopColor="#F6E7B8" />
          <stop offset=".5" stopColor="#D4AF6A" />
          <stop offset="1" stopColor="#9C7330" />
        </linearGradient>
        <linearGradient id={id('gw')} gradientUnits="userSpaceOnUse" x1="246" y1="0" x2="390" y2="40">
          <stop offset="0" stopColor="#F6E7B8" />
          <stop offset=".55" stopColor="#D4AF6A" />
          <stop offset="1" stopColor="#A67C37" />
        </linearGradient>
        <linearGradient id={id('gr')} gradientUnits="userSpaceOnUse" x1="0" y1="62" x2="0" y2="178">
          <stop offset="0" stopColor="#D4AF6A" stopOpacity="0" />
          <stop offset=".5" stopColor="#D4AF6A" />
          <stop offset="1" stopColor="#D4AF6A" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id('glow')} cx="120" cy="120" r="120" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#D4AF6A" stopOpacity=".3" />
          <stop offset="1" stopColor="#D4AF6A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('sh')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={id('wm')}>
          <rect x="262" y="80" width="400" height="52" />
        </clipPath>
      </defs>

      {glow && <circle className="stl-glow" cx="120" cy="120" r="110" fill={`url(#${id('glow')})`} />}

      <g transform="translate(120,168)" fill={`url(#${id('g')})`}>
        {sparks &&
          SPARKS.map(([x, y, d]) => (
            <rect key={`s${x}${y}`} className="stl-spark" style={{ '--sd': `${d}s` } as React.CSSProperties} x={x} y={y} width="4.5" height="4.5" rx="1.2" />
          ))}
        <circle className="stl-knob" cx="0" cy="-90" r="5.5" />
        {PIXELS.map(([x, y, w, d, o]) => (
          <rect key={`p${x}${y}`} className="stl-px" style={{ '--d': `${d}s`, '--o': o } as React.CSSProperties} x={x} y={y} width={w} height={w} rx="1.6" />
        ))}
        <rect className="stl-eye" pathLength={1} x="-66" y="-25.5" width="24" height="24" rx="4" fill="none" stroke={`url(#${id('g')})`} strokeWidth="3" />
        <rect className="stl-plate" x="-81.5" y="6" width="163" height="5" rx="2.5" />
        <rect className="stl-plate2" x="-26" y="15" width="52" height="2" rx="1" opacity=".5" />
      </g>

      {showText && (
        <>
          <rect className="stl-rule" x="236" y="62" width="1.2" height="116" fill={`url(#${id('gr')})`} opacity=".6" />
          <g transform="translate(262,86)" fill="none" strokeWidth="3.2" strokeLinejoin="miter">
            {LETTERS.map((l) => (
              <path
                key={l.x}
                className="stl-ltr"
                pathLength={1}
                style={{ '--ld': `${l.delay}s` } as React.CSSProperties}
                transform={`translate(${l.x},0)`}
                d={l.d}
                stroke={l.gold ? `url(#${id('gw')})` : '#F2EFE8'}
                strokeWidth={l.gold ? 2.2 : undefined}
              />
            ))}
          </g>
          <g clipPath={`url(#${id('wm')})`}>
            <rect className="stl-sheen" x="262" y="80" width="70" height="52" fill={`url(#${id('sh')})`} transform="skewX(-20)" style={{ mixBlendMode: 'overlay' }} />
          </g>
        </>
      )}

      {showTaglines && tagline && (
        <text className="stl-t1" x="262" y="150" fontFamily="'Helvetica Neue',Helvetica,Arial,sans-serif" fontSize="12" letterSpacing="6.2" fill="#E9D9AE">
          {tagline}
        </text>
      )}
      {variant === 'full' && subline && (
        <text className="stl-t2" x="262" y="172" fontFamily="'Helvetica Neue',Helvetica,Arial,sans-serif" fontSize="10.5" letterSpacing="3.4" fill="#8E9AA8">
          {subline}
        </text>
      )}
    </svg>
  )
}
