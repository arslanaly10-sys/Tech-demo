import { useEffect, useState, type FormEvent } from 'react'
import { EnvelopeSimpleIcon, MapPinIcon, PhoneIcon, PaperPlaneTiltIcon, LockSimpleIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'
import { contact } from '../content'
import { AnimatedLogo } from './logo/AnimatedLogo'

/**
 * Closing CTA. The form is drawn as an order ticket: the same object the
 * hero animates, now filled in by the visitor. There is no backend yet, so
 * submitting opens the visitor's mail app with the request prefilled to
 * info@sumeratech.com.
 */
export function Contact() {
  const { t } = useI18n()
  const c = t.contact
  const [status, setStatus] = useState<'idle' | 'error' | 'sent'>('idle')
  // Random ticket number set after mount, so pre-rendered HTML and hydration match.
  const [ticketNo, setTicketNo] = useState('0000')
  useEffect(() => setTicketNo(String(Math.floor(1000 + Math.random() * 9000))), [])

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const get = (k: string) => String(f.get(k) ?? '').trim()
    if (!get('firstName') || !get('email') || !get('company')) {
      setStatus('error')
      return
    }
    const body = [
      `${c.fields.firstName}: ${get('firstName')}`,
      `${c.fields.lastName}: ${get('lastName')}`,
      `${c.fields.email}: ${get('email')}`,
      `${c.fields.company}: ${get('company')}`,
      `${c.fields.industry}: ${get('industry')}`,
      '',
      get('message'),
    ].join('\n')
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`${c.mailSubject}: ${get('company')}`)}&body=${encodeURIComponent(body)}`
    setStatus('sent')
  }

  const label = 'block text-xs font-medium text-slate'

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_80%_50%,#000,transparent_70%)]" />
      <div aria-hidden className="absolute -right-40 top-1/4 -z-10 size-[34rem] rounded-full bg-action/25 blur-[120px]" />

      <div className="mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <h2 className="display text-[clamp(2.4rem,1.4rem+4vw,4.4rem)]">{c.title}</h2>
          <p className="lede mt-6 text-white/65">{c.lede}</p>

          {/* What happens next: a real sequence, so it is numbered. */}
          <h3 className="mt-10 text-sm font-semibold text-white/80">{c.stepsTitle}</h3>
          <ol className="mt-4 space-y-4">
            {c.steps.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-signal font-display text-sm font-semibold text-ink">{i + 1}</span>
                <span className="pt-1 text-white/75">{step}</span>
              </li>
            ))}
          </ol>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm">
            <li>
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 text-white/80 hover:text-signal">
                <EnvelopeSimpleIcon size={18} className="text-signal" />
                {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.phoneHref} className="inline-flex items-center gap-2 text-white/80 hover:text-signal">
                <PhoneIcon size={18} className="text-signal" />
                {contact.phone}
              </a>
            </li>
            <li className="inline-flex items-center gap-2 text-white/80">
              <MapPinIcon size={18} className="text-signal" />
              <span className="sr-only">{c.hqLabel}: </span>
              {c.hq}
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} noValidate className="receipt relative bg-paper px-6 pb-9 pt-10 text-ink shadow-2xl sm:px-9">
          <div className="flex items-start justify-between font-mono text-[13px]">
            <div>
              <p className="font-display text-base font-semibold tracking-tight">{c.ticket}</p>
              <p className="text-slate">#{ticketNo}</p>
            </div>
            <AnimatedLogo variant="mark" animate={false} glow={false} className="h-10 w-auto" title="" />
          </div>
          <div className="perforation my-5" />

          <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
            <label className={label}>
              {c.fields.firstName}
              <input name="firstName" autoComplete="given-name" required className="field" />
            </label>
            <label className={label}>
              {c.fields.lastName}
              <input name="lastName" autoComplete="family-name" className="field" />
            </label>
            <label className={label}>
              {c.fields.email}
              <input name="email" type="email" autoComplete="email" required className="field" />
            </label>
            <label className={label}>
              {c.fields.company}
              <input name="company" autoComplete="organization" required className="field" />
            </label>
            {/* One-tap chips instead of a dropdown: fewer steps to finish the form. */}
            <fieldset className="sm:col-span-2">
              <legend className={label}>{c.fields.industry}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {c.industries.map((i) => (
                  <label key={i} className="cursor-pointer">
                    <input type="radio" name="industry" value={i} className="peer sr-only" />
                    <span className="inline-block rounded-full px-3 py-1.5 text-sm text-ink/80 ring-1 ring-line transition-colors hover:ring-ink/30 peer-checked:bg-ink peer-checked:text-white peer-checked:ring-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal">
                      {i}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className={`${label} sm:col-span-2`}>
              {c.fields.message}
              <textarea name="message" rows={3} className="field resize-none" />
            </label>
          </div>

          <div className="perforation my-6" />

          {status !== 'idle' && (
            <p role="status" className={`mb-4 rounded-lg px-3 py-2 text-sm ${status === 'error' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-800'}`}>
              {status === 'error' ? c.required : c.sent}
            </p>
          )}

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button type="submit" className="btn btn-primary justify-center">
              <PaperPlaneTiltIcon size={18} weight="fill" />
              {c.submit}
            </button>
            <p className="text-sm text-slate">{c.response}</p>
          </div>
          <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-slate">
            <LockSimpleIcon size={14} className="mt-0.5 shrink-0" />
            {c.privacy}
          </p>
        </form>
      </div>
    </section>
  )
}
