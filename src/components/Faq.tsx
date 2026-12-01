import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, m } from 'motion/react'
import { ArrowRightIcon, PlusIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'
import type { QA } from '../content'

/** Accordion. Answers stay in the DOM (hidden) so they are pre-rendered for search engines. */
export function FaqList({ items, idPrefix }: { items: QA[]; idPrefix: string }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const on = open === i
        const id = `${idPrefix}-${i}`
        return (
          <li key={item.q}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(on ? null : i)}
                aria-expanded={on}
                aria-controls={id}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-medium"
              >
                {item.q}
                <PlusIcon size={20} aria-hidden className={`shrink-0 text-slate transition-transform duration-300 ${on ? 'rotate-45' : ''}`} />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on ? (
                <m.div
                  key="open"
                  id={id}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-6 leading-relaxed text-slate">{item.a}</p>
                </m.div>
              ) : (
                <div id={id} hidden>
                  <p>{item.a}</p>
                </div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

/** Home page FAQ: the general questions plus Sumeratech Pay, linking to the full FAQ page. */
export function Faq() {
  const { t, to } = useI18n()
  const items = t.faq.groups.filter((g) => g.id === 'general' || g.id === 'pay').flatMap((g) => g.items).slice(0, 6)
  return (
    <section id="faq" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="h2">{t.faq.title}</h2>
          <Link to={to('faq')} className="mt-6 inline-flex items-center gap-1.5 font-semibold text-action hover:underline">
            {t.common.allFaq}
            <ArrowRightIcon size={16} />
          </Link>
        </div>
        <FaqList items={items} idPrefix="home-faq" />
      </div>
    </section>
  )
}
