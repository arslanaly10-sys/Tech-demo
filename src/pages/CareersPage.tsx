import { Link } from 'react-router'
import { BriefcaseIcon, CodeIcon, EnvelopeSimpleIcon, GraduationCapIcon, NewspaperIcon, PaletteIcon, RocketLaunchIcon, WrenchIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'
import { PageHeader, Section } from '../components/PageHeader'

const fieldIcons = [CodeIcon, PaletteIcon, RocketLaunchIcon, WrenchIcon]
const roleIcons = [GraduationCapIcon, BriefcaseIcon]

export function CareersPage() {
  const { t, to } = useI18n()
  const c = t.careers
  return (
    <>
      <PageHeader eyebrow={c.page.eyebrow} title={c.page.h1} lede={c.page.lede}>
        <a href="#apply" className="btn btn-primary">
          {c.roles[0].cta}
        </a>
      </PageHeader>

      <Section title={c.page.fieldsTitle}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.page.fields.map((f, i) => {
            const I = fieldIcons[i]
            return (
              <li key={f.title} className="rounded-2xl bg-paper p-6 ring-1 ring-line">
                <I size={26} weight="duotone" className="text-action" aria-hidden />
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate">{f.body}</p>
              </li>
            )
          })}
        </ul>
      </Section>

      <section id="apply" className="scroll-mt-24 bg-porcelain pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-[2rem] bg-ink-2 p-7 text-white sm:p-10 lg:p-14">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
              <div>
                <h2 className="h2">{c.title}</h2>
                <p className="mt-5 max-w-md text-white/60">{c.lede}</p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2">
                {c.roles.map((r, i) => {
                  const I = roleIcons[i]
                  return (
                    <li key={r.title} className="flex flex-col rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10">
                      <I size={26} weight="duotone" className="text-signal" aria-hidden />
                      <h3 className="mt-6 font-display text-lg font-semibold tracking-tight">{r.title}</h3>
                      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-white/60">{r.body}</p>
                      <a href={r.href} className="btn btn-ghost-dark mt-6 h-11 self-start">
                        <EnvelopeSimpleIcon size={18} aria-hidden />
                        {r.cta}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Section tone="white" title={c.page.howTitle}>
        <ol className="grid gap-8 md:grid-cols-3">
          {c.page.how.map((s, i) => (
            <li key={s.title}>
              <span className="grid size-9 place-items-center rounded-full bg-ink font-display text-sm font-semibold text-white">{i + 1}</span>
              <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-slate">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16 flex flex-col gap-4 rounded-2xl bg-porcelain p-6 sm:flex-row sm:items-center">
          <NewspaperIcon size={24} className="shrink-0 text-slate" aria-hidden />
          <p className="flex-1 text-[15px] text-slate">
            <span className="font-semibold text-ink">{c.blogTitle}. </span>
            {c.blogBody}
          </p>
          <Link to={to('contact')} className="text-sm font-semibold text-action hover:underline">
            {c.blogCta}
          </Link>
        </div>
      </Section>
    </>
  )
}
