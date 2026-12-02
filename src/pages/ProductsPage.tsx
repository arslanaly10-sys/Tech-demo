import { Link } from 'react-router'
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'
import { accent, productIcon } from '../productMeta'
import { PageHeader } from '../components/PageHeader'
import { AudienceStrip, ProductVisual } from '../components/Products'
import { CtaBand } from '../components/CtaBand'

export function ProductsPage() {
  const { t, to } = useI18n()
  const o = t.products.overview
  return (
    <>
      <PageHeader eyebrow={o.eyebrow} title={o.h1} lede={o.lede}>
        <Link to={to('contact')} className="btn btn-primary">
          {t.common.bookDemo}
        </Link>
      </PageHeader>

      <section className="bg-porcelain py-20 sm:py-28">
        <div className="mx-auto max-w-6xl space-y-20 px-4 sm:space-y-28 sm:px-6">
          {t.products.items.map((p, i) => {
            const a = accent[p.id]
            const Icon = productIcon[p.id]
            return (
              <article key={p.id} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={i % 2 ? 'lg:order-2' : ''}>
                  <ProductVisual p={p} beam={p.id === 'pay'} eager={i === 0} />
                  <AudienceStrip p={p} />
                </div>
                <div>
                  <p className="flex items-center gap-3">
                    <span className={`grid size-10 place-items-center rounded-xl ${a.soft} ${a.text}`}>
                      <Icon size={20} weight="duotone" aria-hidden />
                    </span>
                    <span className="flex items-center gap-1.5 rounded-full bg-paper px-2.5 py-1 text-xs font-semibold ring-1 ring-line">
                      <span className={`size-1.5 rounded-full ${a.dot}`} />
                      {p.status}
                    </span>
                  </p>
                  <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{p.name}</h2>
                  <p className="mt-2 text-lg font-medium text-ink/80">{p.page.h1}</p>
                  <p className="mt-4 leading-relaxed text-slate">{p.body}</p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5 text-[15px] leading-snug">
                        <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${a.soft} ${a.text}`}>
                          <CheckIcon size={12} weight="bold" />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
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
              </article>
            )
          })}
        </div>
      </section>
      <CtaBand />
    </>
  )
}
