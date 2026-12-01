import { GraduationCapIcon, BriefcaseIcon, NewspaperIcon, EnvelopeSimpleIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'

export function Careers() {
  const { t } = useI18n()
  const c = t.careers
  const icons = [GraduationCapIcon, BriefcaseIcon]
  return (
    <section id="careers" className="bg-porcelain pb-24 sm:pb-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-[2rem] bg-ink-2 p-7 text-white sm:p-10 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 className="h2">{c.title}</h2>
              <p className="mt-5 max-w-md text-white/60">{c.lede}</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {c.roles.map((r, i) => {
                const I = icons[i]
                return (
                  <li key={r.title} className="flex flex-col rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10">
                    <I size={26} weight="duotone" className="text-signal" />
                    <h3 className="mt-6 font-display text-lg font-semibold tracking-tight">{r.title}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-white/60">{r.body}</p>
                    <a href={r.href} className="btn btn-ghost-dark mt-6 h-11 self-start">
                      <EnvelopeSimpleIcon size={18} />
                      {r.cta}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
            <NewspaperIcon size={24} className="shrink-0 text-white/50" />
            <p className="flex-1 text-[15px] text-white/60">
              <span className="font-semibold text-white">{c.blogTitle}. </span>
              {c.blogBody}
            </p>
            <a href="#contact" className="text-sm font-semibold text-signal underline-offset-4 hover:underline">
              {c.blogCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
