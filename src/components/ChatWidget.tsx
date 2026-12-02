import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, m } from 'motion/react'
import { ArrowClockwiseIcon, ChatCircleDotsIcon, PaperPlaneRightIcon, XIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'
import { ROUTES } from '../routes'
import { localAnswer } from '../chat/localAnswer'
import { AnimatedLogo } from './logo/AnimatedLogo'

/*
 * Website assistant. Streams answers from /api/chat (Claude, grounded in the
 * site's content). If the endpoint isn't configured or fails, it falls back to
 * the FAQ so visitors still get an answer.
 */

type Msg = { role: 'user' | 'assistant'; content: string; note?: 'offline' | 'error' }

const STORE = 'sumeratech-chat'
const KNOWN_PATHS = new Set<string>(Object.values(ROUTES).flatMap((r) => [r.en, r.tr]))
const MAX_HISTORY = 12

/** Plain text → React: known site paths become links, **bold**, emails, "- " bullets. */
function renderText(text: string, onNavigate: () => void): ReactNode {
  return text.split('\n').map((line, li) => {
    const bullet = /^\s*[-•]\s+/.test(line)
    const body = bullet ? line.replace(/^\s*[-•]\s+/, '') : line
    const parts = body.split(/(\*\*[^*]+\*\*|\/[a-z0-9/-]+|[\w.+-]+@[\w-]+\.[\w.]+)/gi)
    const nodes = parts.map((part, i) => {
      if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>
      const path = part.replace(/[.,;:)]+$/, '')
      if (KNOWN_PATHS.has(path)) {
        return (
          <Fragment key={i}>
            <Link to={path} onClick={onNavigate} className="font-medium text-action underline underline-offset-2">
              {path}
            </Link>
            {part.slice(path.length)}
          </Fragment>
        )
      }
      if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(part)) {
        // Keep a sentence's full stop out of the address.
        const email = part.replace(/[.]+$/, '')
        return (
          <Fragment key={i}>
            <a href={`mailto:${email}`} className="font-medium text-action underline underline-offset-2">
              {email}
            </a>
            {part.slice(email.length)}
          </Fragment>
        )
      }
      return <Fragment key={i}>{part}</Fragment>
    })
    if (!body.trim()) return <span key={li} className="block h-2" />
    return bullet ? (
      <span key={li} className="flex gap-2">
        <span aria-hidden className="text-slate">•</span>
        <span>{nodes}</span>
      </span>
    ) : (
      <span key={li} className="block">
        {nodes}
      </span>
    )
  })
}

export function ChatWidget() {
  const { t, lang, to } = useI18n()
  const c = t.chat
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)
  const abortRef = useRef<AbortController | null>(null)

  // Restore the conversation for this browser tab.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORE)
      if (saved) setMessages(JSON.parse(saved))
    } catch {
      /* storage unavailable */
    }
  }, [])
  useEffect(() => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify(messages.slice(-MAX_HISTORY * 2)))
    } catch {
      /* storage unavailable */
    }
  }, [messages])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, busy])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        launcherRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const update = (fn: (last: Msg) => Msg) =>
    setMessages((prev) => {
      const next = prev.slice()
      next[next.length - 1] = fn(next[next.length - 1])
      return next
    })

  const fallback = (question: string, reason: 'offline' | 'error' | 'busy') => {
    if (reason === 'busy') return update(() => ({ role: 'assistant', content: c.busy, note: 'error' }))
    const answer = localAnswer(question, t, lang)
    update(() =>
      answer
        ? { role: 'assistant', content: `${c.offline}\n\n${answer}`, note: 'offline' }
        : { role: 'assistant', content: reason === 'offline' ? c.noMatch : c.error, note: reason === 'offline' ? 'offline' : 'error' },
    )
  }

  async function ask(question: string) {
    const q = question.trim().slice(0, 1500)
    if (!q || busy) return
    setInput('')
    const asked: Msg = { role: 'user', content: q }
    // Offline/error replies aren't sent to the model, so merge any back-to-back turns they leave behind.
    const history: Msg[] = []
    for (const x of [...messages.filter((x) => !x.note && x.content), asked].slice(-MAX_HISTORY)) {
      const prev = history[history.length - 1]
      if (prev && prev.role === x.role) prev.content = `${prev.content}\n\n${x.content}`
      else history.push({ role: x.role, content: x.content })
    }
    // The API needs the conversation to start with a visitor message.
    while (history.length && history[0].role !== 'user') history.shift()
    setMessages((prev): Msg[] => [...prev, { role: 'user', content: q }, { role: 'assistant', content: '' }])
    setBusy(true)
    const ac = new AbortController()
    abortRef.current = ac
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ lang, messages: history.map(({ role, content }) => ({ role, content })) }),
        signal: ac.signal,
      })
      if (!res.ok || !res.body) {
        fallback(q, res.status === 429 ? 'busy' : res.status === 503 || res.status === 404 ? 'offline' : 'error')
        return
      }
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let text = ''
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        text += decoder.decode(value, { stream: true })
        if (text.includes('\u0000ERROR')) {
          fallback(q, 'error')
          return
        }
        update((last) => ({ ...last, content: text }))
      }
      if (!text.trim()) fallback(q, 'error')
    } catch (err) {
      if ((err as Error).name !== 'AbortError') fallback(q, 'offline')
    } finally {
      setBusy(false)
      abortRef.current = null
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    void ask(input)
  }

  const reset = () => {
    abortRef.current?.abort()
    setMessages([])
    setBusy(false)
    inputRef.current?.focus()
  }

  const close = () => {
    setOpen(false)
    launcherRef.current?.focus()
  }

  return (
    <>
      {/* Launcher */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? c.close : c.open}
        className="fixed bottom-4 right-4 z-[45] grid size-14 place-items-center rounded-full bg-ink text-white shadow-[0_16px_40px_-12px_rgb(6_13_30/0.8)] ring-1 ring-white/15 transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
      >
        {open ? <XIcon size={22} /> : <ChatCircleDotsIcon size={26} weight="fill" className="text-signal" />}
      </button>

      <AnimatePresence>
        {open && (
          <m.section
            id="chat-panel"
            role="dialog"
            aria-label={c.title}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-3 bottom-20 top-20 z-[46] flex flex-col overflow-hidden rounded-3xl bg-paper text-ink shadow-[0_30px_80px_-20px_rgb(6_13_30/0.6)] ring-1 ring-ink/10 sm:inset-x-auto sm:bottom-24 sm:right-6 sm:top-auto sm:h-[min(40rem,calc(100vh-8rem))] sm:w-[24rem]"
          >
            <header className="flex items-center gap-3 bg-ink px-4 py-3 text-white">
              <AnimatedLogo variant="mark" animate={false} glow={false} className="h-9 w-auto" title="" />
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-sm font-semibold tracking-tight">{c.title}</h2>
                <p className="truncate text-xs text-white/55">{c.subtitle}</p>
              </div>
              {messages.length > 0 && (
                <button type="button" onClick={reset} aria-label={c.reset} title={c.reset} className="grid size-9 place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white">
                  <ArrowClockwiseIcon size={16} />
                </button>
              )}
              <button type="button" onClick={close} aria-label={c.close} className="grid size-9 place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white">
                <XIcon size={16} />
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite" aria-busy={busy}>
              <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-porcelain px-3.5 py-2.5 text-[14px] leading-relaxed">{c.greeting}</div>

              {messages.length === 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {c.suggestions.map((s) => (
                    <button key={s} type="button" onClick={() => void ask(s)} className="rounded-full px-3 py-1.5 text-left text-[13px] text-ink/80 ring-1 ring-line hover:bg-porcelain hover:ring-ink/25">
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {messages.map((msg, i) =>
                msg.role === 'user' ? (
                  <div key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-action px-3.5 py-2.5 text-[14px] leading-relaxed text-white">
                    {msg.content}
                  </div>
                ) : (
                  <div key={i} className={`max-w-[88%] rounded-2xl rounded-tl-md px-3.5 py-2.5 text-[14px] leading-relaxed ${msg.note === 'error' ? 'bg-red-50 text-red-800' : 'bg-porcelain'}`}>
                    {msg.content ? (
                      renderText(msg.content, close)
                    ) : (
                      <span className="flex items-center gap-2 text-slate">
                        <span className="flex gap-1" aria-hidden>
                          <span className="size-1.5 animate-bounce rounded-full bg-slate [animation-delay:-0.3s]" />
                          <span className="size-1.5 animate-bounce rounded-full bg-slate [animation-delay:-0.15s]" />
                          <span className="size-1.5 animate-bounce rounded-full bg-slate" />
                        </span>
                        <span className="sr-only">{c.thinking}</span>
                      </span>
                    )}
                  </div>
                ),
              )}
            </div>

            <div className="border-t border-line px-3 pb-3 pt-3">
              <form onSubmit={onSubmit} className="flex items-end gap-2 rounded-2xl bg-porcelain p-1.5 ring-1 ring-line focus-within:ring-2 focus-within:ring-action">
                <label htmlFor="chat-input" className="sr-only">
                  {c.placeholder}
                </label>
                <textarea
                  id="chat-input"
                  ref={inputRef}
                  rows={1}
                  value={input}
                  maxLength={1500}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      void ask(input)
                    }
                  }}
                  placeholder={c.placeholder}
                  className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-2.5 py-2 text-[15px] outline-none placeholder:text-mist"
                />
                <button type="submit" disabled={busy || !input.trim()} aria-label={c.send} className="grid size-10 shrink-0 place-items-center rounded-xl bg-action text-white transition-opacity disabled:opacity-40">
                  <PaperPlaneRightIcon size={18} weight="fill" />
                </button>
              </form>
              <div className="mt-2 flex items-center justify-between gap-3 px-1">
                <p className="text-[11px] leading-snug text-slate">{c.disclaimer}</p>
                <Link to={to('contact')} onClick={close} className="shrink-0 rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-white">
                  {t.common.bookDemo}
                </Link>
              </div>
            </div>
          </m.section>
        )}
      </AnimatePresence>
    </>
  )
}
