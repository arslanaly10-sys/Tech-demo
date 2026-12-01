import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { ArrowRightIcon, ArrowUpRightIcon, CaretDownIcon, ListIcon, XIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'
import type { Lang, ProductId } from '../content'
import { accent, isExternal, onDark, productIcon } from '../productMeta'

/*
 * Navigation patterns researched on navbar.gallery and rebuilt for Sumeratech:
 * - announcement strip above the bar (Glutenot early access)
 * - floating pill bar with a Products mega menu (one card per product + footer row)
 * - scroll-spy highlight of the current section
 * - full-screen mobile menu with large type, a Products accordion, ↗ on external links
 */

const SECTIONS = ['products', 'platform', 'company', 'careers', 'faq', 'contact']

function LangSwitch({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useI18n()
  return (
    <div role="group" aria-label={t.nav.language} className={`flex rounded-full bg-white/[0.06] p-0.5 text-xs font-semibold ${className}`}>
      {(['en', 'tr'] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1 uppercase transition-colors ${lang === l ? 'bg-white text-ink' : 'text-white/60 hover:text-white'}`}
        >
          {l}
        </button>
      ))}
    </div>
  )
}

/** Jump to the products section with one product's tab open. */
function goToProduct(id: ProductId) {
  window.dispatchEvent(new CustomEvent('select-product', { detail: id }))
  document.getElementById('products')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  history.replaceState(null, '', '#products')
}

function useScrollSpy() {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    const onTop = () => window.scrollY < 200 && setActive(null)
    window.addEventListener('scroll', onTop, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onTop)
    }
  }, [])
  return active
}

function Announcement({ hidden }: { hidden: boolean }) {
  const { t } = useI18n()
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem('sumeratech-announce') === 'off'
    } catch {
      return false
    }
  })
  const close = () => {
    setDismissed(true)
    try {
      sessionStorage.setItem('sumeratech-announce', 'off')
    } catch {
      /* storage unavailable */
    }
  }
  const show = !dismissed && !hidden
  return (
    <div className={`grid transition-[grid-template-rows,opacity] duration-300 ${show ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`} aria-hidden={!show}>
      <div className="overflow-hidden">
        <div className="relative mx-auto flex max-w-6xl items-center justify-center gap-3 px-10 pb-1 text-center text-[13px] text-white/70">
          <span className="size-1.5 shrink-0 rounded-full bg-wheat" />
          <p>
            {t.nav.announce}{' '}
            <a href="#contact" tabIndex={show ? 0 : -1} onClick={() => goToProduct('glutenot')} className="font-semibold text-white underline decoration-wheat/60 underline-offset-4 hover:decoration-wheat">
              {t.nav.announceCta}
            </a>
          </p>
          <button type="button" onClick={close} tabIndex={show ? 0 : -1} aria-label={t.nav.dismiss} className="absolute right-4 grid size-7 place-items-center rounded-full text-white/50 hover:bg-white/10 hover:text-white sm:right-6">
            <XIcon size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}

function MegaMenu({ onClose }: { onClose: () => void }) {
  const { t } = useI18n()
  const items = t.products.items
  return (
    <div className="rounded-3xl bg-ink-2/95 p-3 text-white shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)] ring-1 ring-white/10 backdrop-blur-xl">
      <ul className="grid gap-2 md:grid-cols-3">
        {items.map((p) => {
          const Icon = productIcon[p.id]
          return (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => {
                  onClose()
                  goToProduct(p.id)
                }}
                className="group flex h-full w-full flex-col rounded-2xl p-4 text-left transition-colors hover:bg-white/[0.06] focus-visible:bg-white/[0.06]"
              >
                <span className="flex items-center justify-between">
                  <span className={`grid size-10 place-items-center rounded-xl bg-white/[0.07] ${onDark[p.id]}`}>
                    <Icon size={20} weight="duotone" />
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-white/[0.07] px-2 py-0.5 text-[11px] font-semibold text-white/75">
                    <span className={`size-1.5 rounded-full ${accent[p.id].dot}`} />
                    {p.status}
                  </span>
                </span>
                <span className="mt-4 flex items-center gap-1.5 font-display text-[15px] font-semibold tracking-tight">
                  {p.name}
                  <ArrowRightIcon size={14} className="-translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </span>
                <span className="mt-1 text-[13px] leading-snug text-white/55">{p.summary}</span>
              </button>
            </li>
          )
        })}
      </ul>
      <div className="mt-2 flex flex-col gap-3 rounded-2xl bg-white/[0.04] px-4 py-3 text-[13px] sm:flex-row sm:items-center sm:justify-between">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-white/50">
          {t.nav.productsFooter}
          {items
            .filter((p) => isExternal(p.href))
            .map((p) => (
              <a key={p.id} href={p.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 font-mono text-white/80 hover:text-white">
                {p.domain}
                <ArrowUpRightIcon size={12} weight="bold" />
              </a>
            ))}
        </p>
        <a href="#products" onClick={onClose} className="inline-flex items-center gap-1.5 font-semibold text-signal hover:underline">
          {t.nav.seeAll}
          <ArrowRightIcon size={14} />
        </a>
      </div>
    </div>
  )
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const { t } = useI18n()
  const [productsOpen, setProductsOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  const big = 'flex w-full items-center justify-between py-3 font-display text-[1.75rem] font-medium tracking-tight'

  return (
    <m.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.menu}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink px-5 pb-8 pt-4 text-white lg:hidden"
    >
      <div className="flex items-center justify-between">
        <img src="/brand/logo-mark.webp" alt="Sumeratech" className="h-9 w-auto" />
        <button ref={closeRef} type="button" onClick={onClose} aria-label={t.nav.close} className="grid size-11 place-items-center rounded-full ring-1 ring-white/15">
          <XIcon size={20} />
        </button>
      </div>

      <nav className="mt-8 flex-1">
        <ul className="divide-y divide-white/10">
          <li>
            <button type="button" className={big} aria-expanded={productsOpen} onClick={() => setProductsOpen((v) => !v)}>
              {t.nav.products}
              <CaretDownIcon size={22} className={`transition-transform ${productsOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {productsOpen && (
                <m.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  {t.products.items.map((p) => {
                    const Icon = productIcon[p.id]
                    return (
                      <li key={p.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onClose()
                            goToProduct(p.id)
                          }}
                          className="flex w-full items-center gap-3 py-2.5 text-left"
                        >
                          <span className={`grid size-9 place-items-center rounded-xl bg-white/[0.07] ${onDark[p.id]}`}>
                            <Icon size={18} weight="duotone" />
                          </span>
                          <span className="flex-1">
                            <span className="block font-medium">{p.name}</span>
                            <span className="block text-xs text-white/50">{p.status}</span>
                          </span>
                        </button>
                      </li>
                    )
                  })}
                  <li className="pb-3" />
                </m.ul>
              )}
            </AnimatePresence>
          </li>
          {t.nav.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={onClose} className={big}>
                {l.label}
              </a>
            </li>
          ))}
          {t.products.items
            .filter((p) => isExternal(p.href))
            .map((p) => (
              <li key={p.id}>
                <a href={p.href} target="_blank" rel="noopener" className={`${big} text-white/60`}>
                  {p.name}
                  <ArrowUpRightIcon size={20} />
                </a>
              </li>
            ))}
        </ul>
      </nav>

      <div className="mt-8 flex items-center justify-between gap-4">
        <LangSwitch />
        <a href="#contact" onClick={onClose} className="btn btn-primary">
          {t.nav.demo}
        </a>
      </div>
    </m.div>
  )
}

export function Nav() {
  const { t } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const active = useScrollSpy()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const hoverTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const closeMega = useCallback((refocus = false) => {
    setMegaOpen(false)
    if (refocus) triggerRef.current?.focus()
  }, [])

  // Escape closes any menu; clicking outside closes the mega menu.
  useEffect(() => {
    if (!megaOpen && !mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (megaOpen) closeMega(true)
      setMobileOpen(false)
    }
    const onDown = (e: PointerEvent) => {
      if (megaOpen && wrapRef.current && !wrapRef.current.contains(e.target as Node)) setMegaOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [megaOpen, mobileOpen, closeMega])

  // Hover intent for pointer users; click and keyboard work independently.
  const hoverOpen = () => {
    window.clearTimeout(hoverTimer.current)
    setMegaOpen(true)
  }
  const hoverClose = () => {
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setMegaOpen(false), 160)
  }

  const linkCls = (href: string) =>
    `relative rounded-full px-3.5 py-2 text-sm transition-colors hover:bg-white/[0.06] hover:text-white ${
      active === href.slice(1) ? 'text-white' : 'text-white/65'
    }`

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-2 sm:pt-3">
      <Announcement hidden={scrolled} />

      <div ref={wrapRef} className="relative mx-auto max-w-6xl" onPointerLeave={(e) => e.pointerType === 'mouse' && hoverClose()}>
        <nav
          aria-label="Main"
          className={`flex h-14 items-center gap-3 rounded-full pl-3 pr-2 text-white transition-all duration-300 sm:pl-4 ${
            scrolled || megaOpen ? 'bg-ink/80 shadow-[0_12px_40px_-12px_rgb(0_0_0/0.5)] ring-1 ring-white/10 backdrop-blur-xl' : 'bg-transparent'
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5" aria-label="Sumeratech">
            <img src="/brand/logo-mark.webp" alt="" width="28" height="33" className="h-8 w-auto" />
            <img src="/brand/logo-wordmark.webp" alt="Sumeratech" width="600" height="59" className="hidden h-3.5 w-auto sm:block" />
          </a>

          <ul className="ml-auto hidden items-center gap-1 lg:flex">
            <li onPointerEnter={(e) => e.pointerType === 'mouse' && hoverOpen()}>
              <button
                ref={triggerRef}
                type="button"
                aria-expanded={megaOpen}
                aria-controls="mega-products"
                // Hover already opened it for mouse users, so a pointer click only opens;
                // keyboard activation (detail === 0) toggles.
                onClick={(e) => (e.detail === 0 ? setMegaOpen((v) => !v) : setMegaOpen(true))}
                className={`${linkCls('#products')} inline-flex items-center gap-1 ${megaOpen ? 'bg-white/[0.06] text-white' : ''}`}
              >
                {t.nav.products}
                <CaretDownIcon size={12} weight="bold" className={`transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
                {active === 'products' && <span className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-signal" />}
              </button>
            </li>
            {t.nav.links.map((l) => (
              <li key={l.href} onPointerEnter={(e) => e.pointerType === 'mouse' && megaOpen && hoverClose()}>
                <a href={l.href} className={linkCls(l.href)} aria-current={active === l.href.slice(1) ? 'location' : undefined}>
                  {l.label}
                  {active === l.href.slice(1) && <span className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-signal" />}
                </a>
              </li>
            ))}
          </ul>

          <LangSwitch className="ml-auto lg:ml-2" />

          <a href="#contact" className="btn btn-primary hidden h-10 px-4 text-sm sm:inline-flex">
            {t.nav.demo}
          </a>

          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-white ring-1 ring-white/15 lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label={t.nav.menu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <ListIcon size={20} />
          </button>
        </nav>

        <AnimatePresence>
          {megaOpen && (
            <m.div
              id="mega-products"
              initial={{ opacity: 0, y: -6, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.99 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-x-0 top-full hidden pt-2 lg:block"
              onPointerEnter={(e) => e.pointerType === 'mouse' && hoverOpen()}
            >
              <MegaMenu onClose={() => closeMega()} />
            </m.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>{mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}</AnimatePresence>
    </header>
  )
}
