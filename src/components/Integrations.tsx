import { useI18n } from '../i18n'
import { Marquee } from './magicui/marquee'

/** "Works with" strip built on Magic UI's Marquee. Pauses on hover; static for reduced motion. */
export function Integrations({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { t } = useI18n()
  const chip =
    tone === 'dark'
      ? 'rounded-full bg-white/[0.06] px-4 py-2 text-sm font-medium text-white/80 ring-1 ring-white/10'
      : 'rounded-full bg-paper px-4 py-2 text-sm font-medium text-ink/80 ring-1 ring-line'
  return (
    <div className="relative min-w-0 overflow-hidden">
      <p className="sr-only">
        {t.common.worksWith}: {t.integrations.join(', ')}
      </p>
      <Marquee pauseOnHover repeat={3} className="[--duration:35s] motion-reduce:[&>div]:animate-none" aria-hidden>
        {t.integrations.map((name) => (
          <span key={name} className={chip}>
            {name}
          </span>
        ))}
      </Marquee>
      <div aria-hidden className={`pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r ${tone === 'dark' ? 'from-ink' : 'from-porcelain'}`} />
      <div aria-hidden className={`pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l ${tone === 'dark' ? 'from-ink' : 'from-porcelain'}`} />
    </div>
  )
}
