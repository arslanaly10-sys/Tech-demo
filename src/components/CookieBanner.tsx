import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, m } from 'motion/react'
import { CookieIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'

const KEY = 'sumeratech-cookie-consent'
const OPEN_EVENT = 'open-cookie-settings'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

/** Footer "Cookie settings" link calls this to show the banner again. */
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT))

export function CookieBanner() {
  const { t, to } = useI18n()
  // Hidden in the pre-rendered HTML; decided after mount from the stored choice.
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let stored: string | null = null
    try {
      stored = localStorage.getItem(KEY)
    } catch {
      /* storage unavailable */
    }
    if (!stored) setOpen(true)
    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [])

  const decide = (value: 'accepted' | 'rejected') => {
    try {
      localStorage.setItem(KEY, value)
    } catch {
      /* storage unavailable */
    }
    window.gtag?.('consent', 'update', { analytics_storage: value === 'accepted' ? 'granted' : 'denied' })
    setOpen(false)
  }

  return (
    <AnimatePresence>
      {open && (
        <m.div
          role="dialog"
          aria-label={t.cookie.policy}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ delay: 0.8, duration: 0.3 }}
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-3xl bg-ink-2/95 p-5 text-white shadow-2xl ring-1 ring-white/10 backdrop-blur-xl sm:inset-x-auto sm:right-4 sm:bottom-4"
        >
          <div className="flex gap-3">
            <CookieIcon size={22} className="mt-0.5 shrink-0 text-wheat" weight="duotone" aria-hidden />
            <p className="text-sm leading-relaxed text-white/70">
              {t.cookie.body}{' '}
              <Link to={to('cookies')} className="text-white underline underline-offset-2">
                {t.cookie.policy}
              </Link>
            </p>
          </div>
          <div className="mt-4 flex flex-wrap justify-end gap-2">
            <button type="button" onClick={() => decide('rejected')} className="btn btn-ghost-dark h-10 text-sm">
              {t.cookie.reject}
            </button>
            <button type="button" onClick={() => decide('accepted')} className="btn btn-primary h-10 text-sm">
              {t.cookie.accept}
            </button>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
