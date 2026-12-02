import { Link } from 'react-router'
import { ArrowRightIcon, ArrowUpRightIcon, CheckCircleIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'
import type { ProductId } from '../content'
import { accent, audiencePhotos, onDark, productIcon } from '../productMeta'
import { PageHeader, Section } from '../components/PageHeader'
import { ProductVisual } from '../components/Products'
import { FaqList } from '../components/Faq'
import { EarlyAccess } from '../components/EarlyAccess'
import { Integrations } from '../components/Integrations'
import { CtaBand } from '../components/CtaBand'

/** One template for Sumeratech Pay, Sumeratech Guest and Glutenot. */
export function ProductPage({ id }: { id: ProductId }) {
  const { t, to } = useI18n()
  const p = t.products.items.find((i) => i.id === id)!
  const pg = p.page
  const a = accent[id]
  const faq = t.faq.groups.find((g) => g.id === id)
  const others = t.products.items.filter((i) => i.id !== id)
  const isRnD = id === 'glutenot'

  return (
    <>
      <PageHeader eyebrow={pg.eyebrow} title={pg.h1} lede={pg.lede}>
        {isRnD ? (
          <a href="#early-access" className="btn btn-primary">
            {t.earlyAccess.submit}
          </a>
        ) : (
          <Link to={to('contact')} className="btn btn-primary">
            {t.common.bookDemo}
          </Link>
        )}
        {p.href && (
          <a href={p.href} target="_blank" rel="noopener" className="btn btn-ghost-dark">
            {t.products.page.visitLive}
            <ArrowUpRightIcon size={16} weight="bold" />
          </a>
        )}
      </PageHeader>

      {/* Intro: the problem and how the product solves it */}
      <section className="bg-porcelain py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <ProductVisual p={p} beam eager />
          <div className="space-y-5 text-lg leading-relaxed text-ink/85">
            {pg.intro.map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
            {isRnD && (
              <div id="early-access" className="scroll-mt-28 pt-2">
                <EarlyAccess />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* How it works: a real sequence, so the steps are numbered */}
      <Section tone="dark" title={pg.stepsTitle}>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]">
          {pg.steps.map((s, i) => (
            <li key={s.title} className="relative rounded-3xl bg-ink-2 p-6 ring-1 ring-white/10">
              <span className={`grid size-9 place-items-center rounded-full bg-white/[0.07] font-display text-sm font-semibold ${onDark[id]}`}>{i + 1}</span>
              <h3 className="mt-6 font-display text-lg font-semibold leading-snug tracking-tight">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/60">{s.body}</p>
            </li>
          ))}
        </ol>
        {id === 'pay' && (
          <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <h3 className="font-display text-xl font-semibold tracking-tight">{t.products.page.integrationsTitle}</h3>
              <p className="mt-3 text-white/60">{t.products.page.integrationsBody}</p>
            </div>
            <Integrations />
          </div>
        )}
      </Section>

      {/* Features */}
      <Section title={pg.featuresTitle}>
        <div className="space-y-14">
          {pg.featureGroups.map((g) => (
            <div key={g.title}>
              {pg.featureGroups.length > 1 && <h3 className="mb-6 font-display text-lg font-semibold tracking-tight">{g.title}</h3>}
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((f) => (
                  <li key={f.title} className="rounded-2xl bg-paper p-6 ring-1 ring-line">
                    <CheckCircleIcon size={22} weight="duotone" className={a.text} aria-hidden />
                    <h4 className="mt-4 font-semibold">{f.title}</h4>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-slate">{f.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Audience */}
      <Section tone="white" title={pg.audienceTitle}>
        <ul className="grid gap-6 md:grid-cols-3">
          {pg.audience.map((x, i) => (
            <li key={x.title} className="group overflow-hidden rounded-3xl bg-porcelain ring-1 ring-line">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={audiencePhotos[id][i]}
                  alt=""
                  width="800"
                  height="600"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold tracking-tight">{x.title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{x.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {faq && (
        <Section title={`${t.products.page.faqTitle} ${p.name}`}>
          <div className="max-w-3xl">
            <FaqList items={faq.items} idPrefix={`${id}-faq`} />
          </div>
        </Section>
      )}

      {id === 'pay' && <CtaBand />}

      {/* Related products: internal links between product pages */}
      <section className="bg-porcelain pb-24 sm:pb-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-xl font-semibold tracking-tight">{t.products.page.related}</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {others.map((o) => {
              const Icon = productIcon[o.id]
              return (
                <li key={o.id}>
                  <Link to={to(o.id)} className="group flex h-full items-start gap-4 rounded-2xl bg-paper p-6 ring-1 ring-line transition-shadow hover:ring-ink/30">
                    <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${accent[o.id].soft} ${accent[o.id].text}`}>
                      <Icon size={22} weight="duotone" aria-hidden />
                    </span>
                    <span className="flex-1">
                      <span className="flex items-center gap-1.5 font-display text-lg font-semibold tracking-tight">
                        {o.name}
                        <ArrowRightIcon size={16} className="transition-transform group-hover:translate-x-1" aria-hidden />
                      </span>
                      <span className="mt-1 block text-[15px] leading-snug text-slate">{o.summary}</span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}
