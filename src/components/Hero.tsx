import { Link } from 'react-router'
import { m, useReducedMotion } from 'motion/react'
import { useI18n } from '../i18n'
import { OrderFlow } from './OrderFlow'
import { AnimatedLogo } from './logo/AnimatedLogo'

export function Hero() {
  const { t, to } = useI18n()
  const reduce = useReducedMotion()
  const words = t.hero.title.split(' ')

  return (
    <section id="top" className="relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_70%_40%,#000_10%,transparent_70%)]" />
      <div aria-hidden className="absolute -left-40 top-1/3 -z-10 size-[36rem] rounded-full bg-action/20 blur-[120px]" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-32 sm:px-6 md:pt-40 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pb-28">
        <div>
          {/* The supplied animated logo: cloche assembles, wordmark draws, taglines fade in. */}
          <AnimatedLogo variant="lockup" tagline={t.brand.tagline} className="-ml-[3%] mb-10 hidden w-full max-w-[36rem] sm:block" />
          <AnimatedLogo variant="horizontal" className="-ml-[3%] mb-6 w-full max-w-[22rem] sm:hidden" />
          <p className="sr-only">{t.hero.origin}</p>

          <h1 className="display text-[clamp(2.6rem,1.4rem+5.4vw,5.2rem)]" aria-label={t.hero.title}>
            {words.map((w, i) => (
              <m.span
                key={`${w}-${i}`}
                aria-hidden
                className="inline-block"
                initial={reduce ? false : { opacity: 0, y: '0.4em', filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.08 * i, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
              >
                {w}
              </m.span>
            )).flatMap((el, i) => (i ? [' ', el] : [el]))}
          </h1>

          <p className="lede mt-6 text-white/65">{t.hero.lede}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link to={to('contact')} className="btn btn-primary">
              {t.hero.primary}
            </Link>
            <Link to={to('products')} className="btn btn-ghost-dark">
              {t.hero.secondary}
            </Link>
          </div>
        </div>

        <OrderFlow />
      </div>
    </section>
  )
}
