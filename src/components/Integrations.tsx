import { useState } from 'react'
import {
  CookingPotIcon,
  CreditCardIcon,
  DeviceMobileIcon,
  GaugeIcon,
  PaintBrushIcon,
  PauseIcon,
  PlayIcon,
  QrCodeIcon,
  ReceiptIcon,
  ShieldCheckIcon,
  WalletIcon,
  type Icon,
} from '@phosphor-icons/react'
import { useI18n } from '../i18n'
import { Marquee } from './magicui/marquee'

// One icon per chip, in the order of t.integrations.
const chipIcons: Icon[] = [ShieldCheckIcon, CreditCardIcon, ReceiptIcon, QrCodeIcon, CookingPotIcon, WalletIcon, DeviceMobileIcon, GaugeIcon, PaintBrushIcon]

/** Edge fades so items slide in and out instead of being cut off. */
function Fades({ from }: { from: string }) {
  return (
    <>
      <div aria-hidden className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r sm:w-28 ${from}`} />
      <div aria-hidden className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l sm:w-28 ${from}`} />
    </>
  )
}

function Chips({ tone, reverse = false }: { tone: 'dark' | 'light'; reverse?: boolean }) {
  const { t } = useI18n()
  const chip =
    tone === 'dark'
      ? 'inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-sm font-medium text-white/85 ring-1 ring-white/10'
      : 'inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-medium text-ink/80 ring-1 ring-line'
  return (
    <Marquee pauseOnHover reverse={reverse} repeat={4} className="[--duration:45s]" aria-hidden>
      {t.integrations.map((name, i) => {
        const I = chipIcons[i % chipIcons.length]
        return (
          <span key={name} className={chip}>
            <I size={16} weight="duotone" className={tone === 'dark' ? 'text-signal' : 'text-action'} />
            {name}
          </span>
        )
      })}
    </Marquee>
  )
}

/** Moving "works with" chips (Magic UI Marquee). Used inside product pages. */
export function Integrations({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { t } = useI18n()
  return (
    <div className="relative min-w-0 overflow-hidden">
      <p className="sr-only">
        {t.common.worksWith}: {t.integrations.join(', ')}
      </p>
      <Chips tone={tone} />
      <Fades from={tone === 'dark' ? 'from-ink' : 'from-porcelain'} />
    </div>
  )
}

/**
 * Home page strip: a row of photo cards cut from the real product visuals,
 * and a row of feature/partner chips moving the other way. Pauses on hover
 * and with the button (WCAG 2.2.2); reduced-motion users get a scrollable row.
 */
export function Showcase() {
  const { t } = useI18n()
  const s = t.showcase
  const [paused, setPaused] = useState(false)
  return (
    <section aria-label={s.label} className={`relative bg-ink pb-10 pt-6 ${paused ? '[&_.animate-marquee]:[animation-play-state:paused]' : ''}`}>
      <ul className="sr-only">
        {s.cards.map((c) => (
          <li key={c.img}>
            {c.title}: {c.caption}
          </li>
        ))}
        <li>
          {t.common.worksWith}: {t.integrations.join(', ')}
        </li>
      </ul>

      <div className="relative overflow-hidden">
        <Marquee pauseOnHover repeat={2} className="[--duration:110s] [--gap:1.25rem] motion-reduce:overflow-x-auto" aria-hidden>
          {s.cards.map((c) => (
            <figure key={c.img} className="group/card relative h-[200px] w-[280px] shrink-0 overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/10">
              <img
                src={`/marquee/${c.img}.webp`}
                alt=""
                width="560"
                height="400"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/30 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4">
                <span className="block font-display text-[15px] font-semibold tracking-tight text-white">{c.title}</span>
                <span className="mt-0.5 block text-[13px] leading-snug text-white/65">{c.caption}</span>
              </figcaption>
            </figure>
          ))}
        </Marquee>
        <Fades from="from-ink" />
      </div>

      <div className="relative mt-3 overflow-hidden">
        <Chips tone="dark" reverse />
        <Fades from="from-ink" />
      </div>

      <div className="mx-auto mt-3 flex max-w-6xl justify-end px-4 sm:px-6">
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-pressed={paused}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-white/50 ring-1 ring-white/10 hover:text-white motion-reduce:hidden"
        >
          {paused ? <PlayIcon size={12} weight="fill" /> : <PauseIcon size={12} weight="fill" />}
          {paused ? s.play : s.pause}
        </button>
      </div>
    </section>
  )
}
