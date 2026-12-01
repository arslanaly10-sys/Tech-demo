import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { CalendarCheckIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'

/**
 * Phones lose the navbar's demo button, so a floating pill appears once the
 * hero is passed and steps aside where the same action is already on screen.
 */
export function MobileCta() {
  const { t } = useI18n()
  const [pastHero, setPastHero] = useState(false)
  const [atForm, setAtForm] = useState(false)

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.9)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    // Hide wherever the same action is already on screen: the CTA band and the form.
    const targets = [document.getElementById('contact'), document.querySelector('[aria-labelledby=cta-band-title]')].filter(Boolean) as Element[]
    const visible = new Set<Element>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)
        setAtForm(visible.size > 0)
      },
      { threshold: 0.05 },
    )
    targets.forEach((el) => io.observe(el))
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  const show = pastHero && !atForm
  return (
    <AnimatePresence>
      {show && (
        <m.a
          href="#contact"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.2 }}
          className="btn btn-primary fixed inset-x-4 bottom-4 z-40 justify-center shadow-[0_16px_40px_-12px_rgb(47_107_255/0.8)] sm:hidden"
        >
          <CalendarCheckIcon size={18} weight="fill" />
          {t.nav.demo}
        </m.a>
      )}
    </AnimatePresence>
  )
}
