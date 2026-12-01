import { useRef, type MouseEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import {
  ArrowRightIcon,
  BrainIcon,
  CodeIcon,
  CreditCardIcon,
  FlowArrowIcon,
  GlobeHemisphereEastIcon,
  PlugsConnectedIcon,
  ShieldCheckIcon,
  SparkleIcon,
  StackIcon,
  TargetIcon,
  type Icon,
} from '@phosphor-icons/react'
import { useI18n } from '../i18n'

export const iconMap: Record<string, Icon> = {
  code: CodeIcon,
  ai: BrainIcon,
  pay: CreditCardIcon,
  ops: FlowArrowIcon,
  stack: StackIcon,
  target: TargetIcon,
  sparkle: SparkleIcon,
  shield: ShieldCheckIcon,
  plug: PlugsConnectedIcon,
  globe: GlobeHemisphereEastIcon,
}

/** Card with a cursor-following light, after React Bits' SpotlightCard. */
export function SpotlightCard({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <div ref={ref} onMouseMove={onMove} className="group relative overflow-hidden rounded-3xl bg-ink-2 p-6 ring-1 ring-white/10 sm:p-7">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(380px circle at var(--x) var(--y), rgb(63 208 230 / 0.14), transparent 60%)' }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}

/** The six reasons, shared by the platform page. */
export function WhyList() {
  const { t } = useI18n()
  const p = t.platform
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
      <div>
        <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{p.whyTitle}</h2>
        <p className="mt-4 max-w-sm text-white/60">{p.whyLede}</p>
      </div>
      <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
        {p.why.map((w) => {
          const I = iconMap[w.icon]
          return (
            <li key={w.icon} className="flex gap-4">
              <I size={22} className="mt-0.5 shrink-0 text-signal" aria-hidden />
              <div>
                <h3 className="font-semibold">{w.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-white/60">{w.body}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Home page: the four capabilities, linking to the platform page. */
export function Platform() {
  const { t, to } = useI18n()
  const p = t.platform
  return (
    <section id="platform" className="relative isolate overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000,transparent_60%)]" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="h2 max-w-2xl">{p.title}</h2>
            <p className="mt-5 max-w-xl text-white/60">{p.lede}</p>
          </div>
          <Link to={to('platform')} className="btn btn-ghost-dark self-start lg:self-end">
            {t.common.learnMore}
            <span className="sr-only">: {p.page.h1}</span>
            <ArrowRightIcon size={16} />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p.capabilities.map((c) => {
            const I = iconMap[c.icon]
            return (
              <SpotlightCard key={c.icon}>
                <I size={28} weight="duotone" className="text-signal" aria-hidden />
                <p className="mt-8 text-sm text-white/50">{c.area}</p>
                <h3 className="mt-1 font-display text-lg font-semibold leading-snug tracking-tight">{c.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/60">{c.body}</p>
              </SpotlightCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
