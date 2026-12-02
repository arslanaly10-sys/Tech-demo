import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, m } from 'motion/react'
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'
import type { Product, ProductId } from '../content'
import { accent, audiencePhotos, productIcon } from '../productMeta'
import { EarlyAccess } from './EarlyAccess'
import { BorderBeam } from './magicui/border-beam'

export function Browser({ domain, children, beam = false }: { domain: string; children: ReactNode; beam?: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-ink shadow-[0_30px_80px_-30px_rgb(6_13_30/0.6)] ring-1 ring-ink/10">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="mx-auto rounded-md bg-white/[0.06] px-3 py-0.5 font-mono text-[11px] text-white/55">{domain}</span>
      </div>
      {children}
      {/* Magic UI Border Beam: a light tracing the frame of the live product. */}
      {beam && <BorderBeam />}
    </div>
  )
}

export function GlutenotScreen() {
  const { t } = useI18n()
  return (
    <div className="grid aspect-[16/9] place-items-center bg-[radial-gradient(circle_at_30%_20%,rgb(226_178_90/0.25),transparent_60%)] p-5 sm:p-8">
      <ul className="w-full max-w-sm space-y-2.5">
        {t.products.glutenot.map((d) => (
          <li key={d.dish} className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.06] px-4 py-3 text-white ring-1 ring-white/10">
            <span>
              <span className="block text-sm font-medium">{d.dish}</span>
              <span className="block text-xs text-white/50">{d.note}</span>
            </span>
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${d.ok ? 'bg-emerald-400/15 text-emerald-300' : 'bg-wheat/20 text-wheat'}`}>{d.verdict}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ProductVisual({ p, beam = false, eager = false }: { p: Product; beam?: boolean; eager?: boolean }) {
  return (
    <Browser domain={p.domain} beam={beam}>
      {p.image ? (
        <img src={p.image} alt={p.imageAlt ?? ''} className="aspect-[16/9] w-full object-cover" loading={eager ? 'eager' : 'lazy'} width="1400" height="788" />
      ) : (
        <GlutenotScreen />
      )}
    </Browser>
  )
}

/** Who the product is for, in real photos (same set as the product page's "Built for" cards). */
export function AudienceStrip({ p }: { p: Product }) {
  return (
    <ul className="mt-4 grid grid-cols-3 gap-3">
      {p.page.audience.map((x, i) => (
        <li key={x.title} className="relative aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-line">
          <img src={audiencePhotos[p.id][i]} alt="" width="800" height="600" loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-transparent" />
          <span className="absolute inset-x-2 bottom-1.5 text-[11px] font-semibold leading-tight text-white sm:inset-x-3 sm:bottom-2 sm:text-xs">{x.title}</span>
        </li>
      ))}
    </ul>
  )
}

function Panel({ p }: { p: Product }) {
  const { t, to } = useI18n()
  const a = accent[p.id]
  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
      <div>
        <ProductVisual p={p} beam={p.id === 'pay'} />
        <AudienceStrip p={p} />
        {p.id === 'pay' && (
          <div className="mt-8">
            <h3 className="font-display text-sm font-semibold">{t.products.payOptionsTitle}</h3>
            <ul className="mt-3 grid gap-3 sm:grid-cols-3">
              {t.products.payOptions.map((o) => (
                <li key={o.title} className="rounded-2xl bg-paper p-4 ring-1 ring-line">
                  <p className="text-sm font-semibold">{o.title}</p>
                  <p className="mt-1 text-sm leading-snug text-slate">{o.note}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div>
        <h3 className="font-display text-2xl font-semibold tracking-tight">{p.name}</h3>
        <p className="mt-3 text-lg leading-relaxed text-ink/85">{p.body}</p>
        <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {p.bullets.map((f) => (
            <li key={f} className="flex gap-2.5 text-[15px] leading-snug">
              <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${a.soft} ${a.text}`}>
                <CheckIcon size={12} weight="bold" />
              </span>
              {f}
            </li>
          ))}
        </ul>
        {p.id === 'glutenot' && <EarlyAccess />}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={to(p.id)} className="btn btn-primary">
            {t.common.learnMore}
            <span className="sr-only">: {p.name}</span>
            <ArrowRightIcon size={16} weight="bold" />
          </Link>
          {p.href && (
            <a href={p.href} target="_blank" rel="noopener" className="btn btn-ghost-light">
              {p.domain}
              <ArrowUpRightIcon size={16} weight="bold" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

/** Home page product switcher. Each panel links to the full product page. */
export function Products() {
  const { t } = useI18n()
  const items = t.products.items
  const [active, setActive] = useState<ProductId>('pay')
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const current = items.find((p) => p.id === active)!

  const onKey = (e: KeyboardEvent, i: number) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = (i + dir + items.length) % items.length
    setActive(items[next].id)
    tabs.current[next]?.focus()
  }

  return (
    <section id="products" className="bg-porcelain py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className="h2">{t.products.title}</h2>
          <p className="lede text-slate lg:justify-self-end">{t.products.lede}</p>
        </div>

        <div role="tablist" aria-label={t.nav.products} className="mt-12 grid gap-3 md:grid-cols-3">
          {items.map((p, i) => {
            const a = accent[p.id]
            const Icon = productIcon[p.id]
            const on = p.id === active
            return (
              <button
                key={p.id}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={on}
                aria-controls={`panel-${p.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(p.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={`group relative rounded-2xl p-5 text-left transition-all duration-300 ${on ? `bg-ink text-white shadow-xl ring-2 ${a.ring}` : 'bg-paper ring-1 ring-line hover:ring-ink/25'}`}
              >
                <span className="flex items-center justify-between">
                  <span className={`grid size-10 place-items-center rounded-xl ${on ? 'bg-white/10 text-white' : `${a.soft} ${a.text}`}`}>
                    <Icon size={20} weight="duotone" />
                  </span>
                  <span className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${on ? 'bg-white/10' : 'bg-porcelain'}`}>
                    <span className={`size-1.5 rounded-full ${a.dot} ${p.id === 'pay' ? 'animate-pulse' : ''}`} />
                    {p.status}
                  </span>
                </span>
                <span className="mt-5 block font-display text-lg font-semibold tracking-tight">{p.name}</span>
                <span className={`mt-1 block text-sm leading-snug ${on ? 'text-white/65' : 'text-slate'}`}>{p.summary}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-12" role="tabpanel" id={`panel-${current.id}`} aria-labelledby={`tab-${current.id}`}>
          <AnimatePresence mode="wait">
            <m.div key={current.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
              <Panel p={current} />
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
