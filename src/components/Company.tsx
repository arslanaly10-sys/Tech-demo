import { Link } from 'react-router'
import { ArrowRightIcon, QuotesIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'

export function Facts() {
  const { t } = useI18n()
  return (
    <dl className="grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {t.company.facts.map((f) => (
        <div key={f.label} className="py-6 sm:px-6 sm:first:pl-0">
          <dt className="text-sm text-slate">{f.label}</dt>
          <dd className="mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{f.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Founder photo with her own words. `short` shows one sentence for the home page. */
export function FounderCard({ short = false }: { short?: boolean }) {
  const { t } = useI18n()
  const c = t.company
  return (
    <figure className="grid overflow-hidden rounded-[2rem] bg-paper ring-1 ring-line md:grid-cols-[2fr_3fr]">
      <img
        src="/founder/sumeyra-topal-founder.webp"
        alt={c.photoAlt}
        width="900"
        height="1260"
        loading="lazy"
        className={`h-full w-full object-cover object-top ${short ? 'max-h-[24rem] md:max-h-[28rem]' : 'max-h-[34rem] md:max-h-none'}`}
      />
      <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
        <QuotesIcon size={36} weight="fill" className="text-action" aria-hidden />
        <blockquote className={`mt-5 space-y-4 leading-relaxed text-ink/85 ${short ? 'font-display text-xl font-medium tracking-tight sm:text-2xl' : 'text-[17px]'}`}>
          {short ? <p>{c.founderShort}</p> : c.founderQuote.map((para) => <p key={para.slice(0, 24)}>{para}</p>)}
        </blockquote>
        <figcaption className="mt-8 border-t border-line pt-6">
          <p className="font-display text-xl font-semibold tracking-tight">Sümeyra Topal</p>
          <p className="text-sm text-slate">{c.founderRole}</p>
          {!short && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {c.principles.map((p) => (
                <li key={p} className="rounded-full bg-porcelain px-3 py-1.5 text-xs font-medium text-ink/75">
                  {p}
                </li>
              ))}
            </ul>
          )}
        </figcaption>
      </div>
    </figure>
  )
}

/** Home page: company summary, facts and a short founder quote. */
export function Company() {
  const { t, to } = useI18n()
  const c = t.company
  return (
    <section id="company" className="bg-porcelain py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h2 className="h2">{c.title}</h2>
          <div>
            <p className="text-lg leading-relaxed text-slate">{c.body}</p>
            <Link to={to('company')} className="mt-5 inline-flex items-center gap-1.5 font-semibold text-action hover:underline">
              {t.common.learnMore}
              <span className="sr-only">: {c.page.h1}</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
        <div className="mt-14">
          <Facts />
        </div>
        <div className="mt-16">
          <FounderCard short />
        </div>
      </div>
    </section>
  )
}
