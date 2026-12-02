// Vercel Function: POST /api/chat
// Streams the website assistant's answer as plain text. The system prompt is the
// site's own content (api/_knowledge.ts, generated from src/content) and is cached.
//
// Needs ANTHROPIC_API_KEY in the Vercel project's environment variables.
// Without it the endpoint answers 503 and the widget falls back to the FAQ.
import Anthropic from '@anthropic-ai/sdk'
import { SYSTEM_PROMPT } from './_knowledge.js'

export const config = { maxDuration: 60 }

// Only process.env is needed from Node's types; declared here so the function
// type-checks without @types/node in Vercel's build.
declare const process: { env: Record<string, string | undefined> }

// Claude Opus 5.5 at low effort: chat answers are short and grounded in the prompt.
// Override with CHAT_MODEL (e.g. claude-haiku-5-5) to trade quality for cost.
const MODEL = process.env.CHAT_MODEL || 'claude-opus-5-5'

const MAX_TURNS = 20
const MAX_CHARS_PER_MESSAGE = 1500
const MAX_TOTAL_CHARS = 12000

// Best-effort per-IP limit. Serverless instances don't share memory, so this only
// slows down a single abusive client; use a shared store (e.g. Vercel KV) for a hard cap.
const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 30
const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_REQUESTS
}

const json = (status: number, body: object) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

type Turn = { role: 'user' | 'assistant'; content: string }

function parseMessages(body: unknown): Turn[] | null {
  if (!body || typeof body !== 'object') return null
  const raw = (body as { messages?: unknown }).messages
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_TURNS) return null
  const turns: Turn[] = []
  let total = 0
  for (const m of raw) {
    if (!m || typeof m !== 'object') return null
    const { role, content } = m as { role?: unknown; content?: unknown }
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string') return null
    const text = content.trim().slice(0, MAX_CHARS_PER_MESSAGE)
    if (!text) return null
    total += text.length
    turns.push({ role, content: text })
  }
  // The conversation must alternate and end with the visitor's message.
  if (total > MAX_TOTAL_CHARS || turns[0].role !== 'user' || turns[turns.length - 1].role !== 'user') return null
  for (let i = 1; i < turns.length; i++) if (turns[i].role === turns[i - 1].role) return null
  return turns
}

let client: Anthropic | null = null

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) return json(503, { error: 'not_configured' })

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (rateLimited(ip)) return json(429, { error: 'rate_limited' })

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return json(400, { error: 'invalid_json' })
  }
  const messages = parseMessages(body)
  if (!messages) return json(400, { error: 'invalid_messages' })
  const lang = (body as { lang?: unknown }).lang === 'tr' ? 'tr' : 'en'

  client ??= new Anthropic()

  const stream = client.beta.messages.stream({
    model: MODEL,
    max_tokens: 4096,
    // Re-run on a fallback model if the request is declined for policy reasons.
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: 'low' },
    system: [
      // Large, stable prefix: cached across all visitors.
      { type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } },
      // Small per-request hint after the cache breakpoint.
      { type: 'text', text: lang === 'tr' ? 'The visitor is on the Turkish version of the site.' : 'The visitor is on the English version of the site.' },
    ],
    messages,
  })

  const encoder = new TextEncoder()
  const body$ = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            controller.enqueue(encoder.encode(event.delta.text))
          }
        }
        const final = await stream.finalMessage()
        if (final.stop_reason === 'refusal') {
          controller.enqueue(encoder.encode(lang === 'tr' ? 'Bu konuda yardımcı olamıyorum. Sumeratech ürünleriyle ilgili başka bir sorunuz varsa sorabilirsiniz.' : "I can't help with that. Feel free to ask anything about Sumeratech and its products."))
        } else if (final.stop_reason === 'max_tokens') {
          controller.enqueue(encoder.encode('…'))
        }
      } catch (err) {
        console.error('chat stream failed', err instanceof Anthropic.APIError ? `${err.status} ${err.message}` : err)
        controller.enqueue(encoder.encode('\u0000ERROR'))
      } finally {
        controller.close()
      }
    },
    cancel() {
      stream.abort()
    },
  })

  return new Response(body$, {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' },
  })
}
