import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { ListIcon, XIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'
import type { Lang } from '../content'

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

export function Nav() {
  const { t } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:pt-4">
      <nav
        className={`mx-auto flex h-14 max-w-6xl items-center gap-3 rounded-full pl-3 pr-2 text-white transition-all duration-300 sm:pl-4 ${
          scrolled ? 'bg-ink/80 shadow-[0_12px_40px_-12px_rgb(0_0_0/0.5)] ring-1 ring-white/10 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label="Sumeratech">
          <img src="/brand/logo-mark.webp" alt="" width="28" height="33" className="h-8 w-auto" />
          <img src="/brand/logo-wordmark.webp" alt="Sumeratech" width="600" height="59" className="hidden h-3.5 w-auto sm:block" />
        </a>

        <ul className="ml-auto hidden items-center gap-1 lg:flex">
          {t.nav.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-3.5 py-2 text-sm text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white">
                {l.label}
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
          onClick={() => setOpen(true)}
          aria-label={t.nav.menu}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <ListIcon size={20} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-3 top-3 z-50 rounded-3xl bg-ink-2 p-3 text-white shadow-2xl ring-1 ring-white/10 lg:hidden"
          >
            <div className="flex items-center justify-between pb-2 pl-2">
              <img src="/brand/logo-mark.webp" alt="" className="h-8 w-auto" />
              <button type="button" onClick={() => setOpen(false)} aria-label={t.nav.close} className="grid size-10 place-items-center rounded-full ring-1 ring-white/15">
                <XIcon size={18} />
              </button>
            </div>
            <ul className="grid">
              {t.nav.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-3 py-3 font-display text-lg hover:bg-white/5">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary mt-2 w-full justify-center">
              {t.nav.demo}
            </a>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
