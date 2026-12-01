import { useMemo, useState, type FormEvent } from 'react'
import { EnvelopeSimpleIcon, MapPinIcon, PhoneIcon, PaperPlaneTiltIcon, LockSimpleIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'
import { contact } from '../content'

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
  const ticketNo = useMemo(() => String(Math.floor(1000 + Math.random() * 9000)), [])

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

          <ul className="mt-10 space-y-5">
            <li className="flex items-center gap-4">
              <span className="grid size-11 place-items-center rounded-full bg-white/[0.06] ring-1 ring-white/10">
                <EnvelopeSimpleIcon size={20} className="text-signal" />
              </span>
              <span>
                <span className="block text-sm text-white/50">{c.salesLabel}</span>
                <a href={`mailto:${contact.email}`} className="font-medium hover:text-signal">
                  {contact.email}
                </a>
              </span>
            </li>
            <li className="flex items-center gap-4">
              <span className="grid size-11 place-items-center rounded-full bg-white/[0.06] ring-1 ring-white/10">
                <PhoneIcon size={20} className="text-signal" />
              </span>
              <a href={contact.phoneHref} className="font-medium hover:text-signal">
                {contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-4">
              <span className="grid size-11 place-items-center rounded-full bg-white/[0.06] ring-1 ring-white/10">
                <MapPinIcon size={20} className="text-signal" />
              </span>
              <span>
                <span className="block text-sm text-white/50">{c.hqLabel}</span>
                <span className="font-medium">{c.hq}</span>
              </span>
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} noValidate className="receipt relative bg-paper px-6 pb-9 pt-10 text-ink shadow-2xl sm:px-9">
          <div className="flex items-start justify-between font-mono text-[13px]">
            <div>
              <p className="font-display text-base font-semibold tracking-tight">{c.ticket}</p>
              <p className="text-slate">#{ticketNo}</p>
            </div>
            <img src="/brand/logo-mark.webp" alt="" className="h-9 w-auto" />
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
            <label className={`${label} sm:col-span-2`}>
              {c.fields.industry}
              <select name="industry" defaultValue="" className="field appearance-none">
                <option value="" disabled>
                  {c.industryPlaceholder}
                </option>
                {c.industries.map((i) => (
                  <option key={i}>{i}</option>
                ))}
              </select>
            </label>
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
