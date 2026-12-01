import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { CaretRightIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'
import { breadcrumb } from '../seo'
import { ROUTES } from '../routes'
import { DotPattern } from './magicui/dot-pattern'

/** Dark header shared by every inner page: breadcrumbs, H1, lede and optional actions. */
export function PageHeader({ eyebrow, title, lede, children }: { eyebrow?: string; title: string; lede?: string; children?: ReactNode }) {
  const { t, lang, routeKey } = useI18n()
  const crumbs = routeKey && routeKey !== 'home' ? breadcrumb(routeKey, lang) : []
  return (
    <header className="relative isolate overflow-hidden bg-ink pb-16 pt-32 text-white sm:pb-20 sm:pt-40">
      <DotPattern className="-z-10 [mask-image:radial-gradient(ellipse_at_top_right,#000_10%,transparent_65%)]" />
      <div aria-hidden className="absolute -left-40 top-0 -z-10 size-[30rem] rounded-full bg-action/20 blur-[120px]" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {crumbs.length > 0 && (
          <nav aria-label={t.common.breadcrumb} className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/50">
              {crumbs.map((c, i) => (
                <li key={c.key} className="flex items-center gap-1.5">
                  {i > 0 && <CaretRightIcon size={12} aria-hidden />}
                  {i < crumbs.length - 1 ? (
                    <Link to={ROUTES[c.key][lang]} className="hover:text-white">
                      {c.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white/80">
                      {c.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="mb-4 text-sm font-medium text-signal">{eyebrow}</p>}
        <h1 className="display max-w-4xl text-[clamp(2.3rem,1.3rem+4vw,4.2rem)]">{title}</h1>
        {lede && <p className="lede mt-6 text-white/65">{lede}</p>}
        {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
      </div>
    </header>
  )
}

/** Consistent section wrapper for inner pages. */
export function Section({ id, title, lede, tone = 'light', children, className = '' }: { id?: string; title?: string; lede?: string; tone?: 'light' | 'white' | 'dark'; children: ReactNode; className?: string }) {
  const bg = tone === 'dark' ? 'bg-ink text-white' : tone === 'white' ? 'bg-paper' : 'bg-porcelain'
  return (
    <section id={id} className={`${bg} py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {title && <h2 className="h2 max-w-3xl">{title}</h2>}
        {lede && <p className={`lede mt-5 ${tone === 'dark' ? 'text-white/65' : 'text-slate'}`}>{lede}</p>}
        <div className={title || lede ? 'mt-12' : ''}>{children}</div>
      </div>
    </section>
  )
}
