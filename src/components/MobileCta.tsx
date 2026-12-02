import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, m } from 'motion/react'
import { CalendarCheckIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'

/**
 * Phones lose the navbar's demo button, so a floating pill appears after the
 * first screen and steps aside where the same action is already on screen
 * (the CTA band, the demo form) and on the contact page itself.
 */
export function MobileCta() {
  const { t, to, routeKey } = useI18n()
  const [pastHero, setPastHero] = useState(false)
  const [covered, setCovered] = useState(false)

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.9)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const targets = [...document.querySelectorAll('#contact, [aria-labelledby=cta-band-title]')]
    const visible = new Set<Element>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target)
          else visible.delete(e.target)
        }
        setCovered(visible.size > 0)
      },
      { threshold: 0.05 },
    )
    targets.forEach((el) => io.observe(el))
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [routeKey])

  const show = pastHero && !covered && routeKey !== 'contact'
  return (
    <AnimatePresence>
      {show && (
        <m.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-4 left-4 right-[5.25rem] z-40 sm:hidden"
        >
          <Link to={to('contact')} className="btn btn-primary w-full justify-center shadow-[0_16px_40px_-12px_rgb(47_107_255/0.8)]">
            <CalendarCheckIcon size={18} weight="fill" aria-hidden />
            {t.common.bookDemo}
          </Link>
        </m.div>
      )}
    </AnimatePresence>
  )
}
