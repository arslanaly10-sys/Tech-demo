import type { Content, Lang } from '../content'

/*
 * Offline fallback for the chat widget: when the AI endpoint isn't configured or
 * fails, answer from the FAQ by simple keyword overlap. Never invents anything.
 */

const STOP = new Set(
  'a an and are as at be by can do does for from how i in is it me my of on or our the to we what when where which who why with you your bir bu ve ile mi mı mu mü ne nasıl için de da ki şu var mı hangi nedir olan olarak ya veya gibi çok daha'.split(' '),
)

function tokens(text: string, lang: Lang) {
  return text
    .toLocaleLowerCase(lang === 'tr' ? 'tr-TR' : 'en-US')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9ıüöçşğ\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP.has(w))
    // Crude stemming so "payments" matches "payment" and "ödemeler" matches "ödeme".
    .map((w) => w.replace(/(ler|lar|leri|ları|s)$/, ''))
}

export function localAnswer(question: string, t: Content, lang: Lang): string | null {
  const q = new Set(tokens(question, lang))
  if (!q.size) return null
  let best: { score: number; a: string } | null = null
  for (const g of t.faq.groups) {
    for (const item of g.items) {
      const qt = tokens(item.q, lang)
      const at = tokens(item.a, lang)
      let score = 0
      for (const w of q) {
        if (qt.includes(w)) score += 3
        else if (at.includes(w)) score += 1
      }
      if (!best || score > best.score) best = { score, a: item.a }
    }
  }
  return best && best.score >= 3 ? best.a : null
}
