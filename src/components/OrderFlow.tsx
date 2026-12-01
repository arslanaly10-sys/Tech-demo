import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useInView, useReducedMotion } from 'motion/react'
import {
  QrCodeIcon,
  CookingPotIcon,
  BellRingingIcon,
  CreditCardIcon,
  ReceiptIcon,
  ArrowCounterClockwiseIcon,
  CheckIcon,
} from '@phosphor-icons/react'
import { useI18n } from '../i18n'
import { order } from '../content'

const icons = [QrCodeIcon, CookingPotIcon, BellRingingIcon, CreditCardIcon, ReceiptIcon]
const STEP_MS = 2100

/**
 * The hero's one memorable moment: a real order ticket moving through
 * Sumeratech Pay's actual flow (QR → kitchen → waiter → iyzico → Paraşüt).
 * Plays once when visible; steps are buttons so people can scrub it.
 */
export function OrderFlow() {
  const { t } = useI18n()
  const steps = t.hero.steps
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [step, setStep] = useState(reduce ? steps.length - 1 : 0)
  const [playing, setPlaying] = useState(!reduce)

  useEffect(() => {
    if (!playing || !inView) return
    if (step >= steps.length - 1) {
      setPlaying(false)
      return
    }
    const id = window.setTimeout(() => setStep((s) => s + 1), STEP_MS)
    return () => window.clearTimeout(id)
  }, [playing, inView, step, steps.length])

  const total = order.reduce((s, i) => s + i.qty * i.price, 0)
  const paid = step >= 3

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[30rem]" aria-label={t.hero.flowLabel} role="group">
      {/* glow under the ticket */}
      <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(63_208_230/0.22),transparent)] blur-2xl" />

      <div className="grid grid-cols-[1fr_auto] gap-4 sm:gap-6">
        {/* Ticket */}
        <div className="receipt relative bg-paper px-5 pb-7 pt-8 font-mono text-[13px] text-ink shadow-2xl sm:px-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-display text-sm font-semibold tracking-tight">Sumeratech Pay</p>
              <p className="text-slate">{t.hero.table} / #4821</p>
            </div>
            <div className="grid size-10 place-items-center rounded-md bg-ink text-white">
              <QrCodeIcon size={22} />
            </div>
          </div>

          <div className="perforation my-4" />

          <p className="mb-2 text-slate">{t.hero.order}</p>
          <ul className="space-y-1.5">
            {order.map((i, idx) => (
              <m.li
                key={i.name}
                initial={reduce ? false : { opacity: 0, x: -6 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + idx * 0.25 }}
                className="flex justify-between gap-3"
              >
                <span>
                  {i.qty}× {i.name}
                </span>
                <span>${i.price}</span>
              </m.li>
            ))}
          </ul>

          <div className="perforation my-4" />

          <div className="flex items-center justify-between gap-2">
            <span className="text-slate">{t.hero.total}</span>
            {/* PAID stamp, lands when the payment step is reached */}
            <AnimatePresence>
              {paid && (
                <m.span
                  initial={reduce ? false : { scale: 1.8, opacity: 0, rotate: -16 }}
                  animate={{ scale: 1, opacity: 1, rotate: -8 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                  className="ml-auto mr-1 rounded border-2 border-emerald-600 px-1.5 font-display text-xs font-bold tracking-wide text-emerald-600"
                  aria-hidden
                >
                  iyzico ✓
                </m.span>
              )}
            </AnimatePresence>
            <span className="font-display text-xl font-semibold">${total}</span>
          </div>

          {/* status line that changes with the step */}
          <div className="mt-4 h-9 overflow-hidden rounded-md bg-porcelain">
            <AnimatePresence mode="wait" initial={false}>
              <m.p
                key={step}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex h-9 items-center gap-2 px-3 text-[12px]"
                aria-live="polite"
              >
                <span className={`size-2 rounded-full ${step === steps.length - 1 ? 'bg-emerald-500' : 'animate-pulse bg-action'}`} />
                {steps[step].title}
              </m.p>
            </AnimatePresence>
          </div>

        </div>

        {/* Step rail */}
        <ol className="relative flex flex-col justify-between py-2">
          <span aria-hidden className="absolute left-[19px] top-6 bottom-6 w-px bg-white/15" />
          <m.span
            aria-hidden
            className="absolute left-[19px] top-6 w-px origin-top bg-signal"
            animate={{ height: `calc((100% - 3rem) * ${step / (steps.length - 1)})` }}
            transition={{ duration: reduce ? 0 : 0.5, ease: 'easeOut' }}
          />
          {steps.map((s, i) => {
            const Icon = icons[i]
            const done = i < step
            const active = i === step
            return (
              <li key={s.key} className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false)
                    setStep(i)
                  }}
                  aria-current={active ? 'step' : undefined}
                  className="group flex items-center gap-3 text-left"
                >
                  <span
                    className={`relative grid size-10 shrink-0 place-items-center rounded-full ring-1 transition-colors duration-300 ${
                      active ? 'bg-signal text-ink ring-signal' : done ? 'bg-ink-3 text-signal ring-signal/40' : 'bg-ink-2 text-white/40 ring-white/15 group-hover:text-white/80'
                    }`}
                  >
                    {done ? <CheckIcon size={16} weight="bold" /> : <Icon size={18} weight={active ? 'fill' : 'regular'} />}
                  </span>
                  <span className="hidden w-36 sm:block">
                    <span className={`block text-sm font-medium leading-tight transition-colors ${active ? 'text-white' : done ? 'text-white/70' : 'text-white/40'}`}>{s.title}</span>
                    <span className="block text-xs leading-snug text-white/40">{s.note}</span>
                  </span>
                  <span className="sr-only sm:hidden">{s.title}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      <button
        type="button"
        onClick={() => {
          setStep(0)
          setPlaying(true)
        }}
        className={`mt-5 inline-flex items-center gap-1.5 text-xs text-white/50 transition-opacity hover:text-white ${playing ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
        tabIndex={playing ? -1 : 0}
      >
        <ArrowCounterClockwiseIcon size={14} /> {t.hero.replay}
      </button>
    </div>
  )
}
