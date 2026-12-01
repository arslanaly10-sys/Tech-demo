import { useState, type FormEvent } from 'react'
import { ArrowRightIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'
import { contact } from '../content'

/**
 * One-field signup for Glutenot early access (cta.gallery "Form" pattern):
 * a single input, a benefit-led button, and a line that removes the risk.
 * No backend yet, so it opens a prefilled email to info@sumeratech.com.
 */
export function EarlyAccess() {
  const { t } = useI18n()
  const e = t.earlyAccess
  const [status, setStatus] = useState<'idle' | 'invalid' | 'sent'>('idle')

  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const email = String(new FormData(ev.currentTarget).get('email') ?? '').trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('invalid')
      return
    }
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(e.subject)}&body=${encodeURIComponent(email)}`
    setStatus('sent')
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 max-w-md">
      <label htmlFor="early-email" className="text-sm font-semibold">
        {e.label}
      </label>
      <div className="mt-2 flex rounded-full bg-paper p-1 ring-1 ring-line focus-within:ring-2 focus-within:ring-wheat">
        <input
          id="early-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={e.placeholder}
          aria-invalid={status === 'invalid'}
          aria-describedby="early-note"
          className="min-w-0 flex-1 bg-transparent px-4 text-[15px] outline-none placeholder:text-mist"
        />
        <button type="submit" className="btn h-11 bg-ink px-4 text-sm text-white hover:bg-ink-3">
          {e.submit}
          <ArrowRightIcon size={14} weight="bold" />
        </button>
      </div>
      <p id="early-note" role={status === 'idle' ? undefined : 'status'} className={`mt-2 text-sm ${status === 'invalid' ? 'text-red-700' : status === 'sent' ? 'text-emerald-800' : 'text-slate'}`}>
        {status === 'invalid' ? e.invalid : status === 'sent' ? e.sent : e.note}
      </p>
    </form>
  )
}
