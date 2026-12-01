import { Link } from 'react-router'
import { useI18n } from '../i18n'
import { PageHeader } from '../components/PageHeader'

export function LegalPage({ doc }: { doc: 'privacy' | 'kvkk' | 'terms' | 'cookies' }) {
  const { t, to } = useI18n()
  const d = t.legal[doc]
  return (
    <>
      <PageHeader title={d.title} lede={d.intro} />
      <article className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-sm text-slate">{d.updated}</p>
          {d.sections.map((s) => (
            <section key={s.heading} className="mt-10">
              <h2 className="font-display text-xl font-semibold tracking-tight">{s.heading}</h2>
              {s.body.map((para) => (
                <p key={para.slice(0, 32)} className="mt-3 leading-relaxed text-ink/85">
                  {para}
                </p>
              ))}
              {s.list && (
                <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-ink/85 marker:text-slate">
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <nav aria-label={t.footer.company} className="mt-16 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-sm">
            {t.footer.legal
              .filter((l) => l.key !== doc)
              .map((l) => (
                <Link key={l.key} to={to(l.key)} className="font-semibold text-action hover:underline">
                  {l.label}
                </Link>
              ))}
          </nav>
        </div>
      </article>
    </>
  )
}
