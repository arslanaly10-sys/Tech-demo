import { en, type Content } from './en'
import { tr } from './tr'
import type { Lang } from './types'

export type { Content }
export * from './types'

export const content: Record<Lang, Content> = { en, tr }

export const contact = {
  email: 'info@sumeratech.com',
  phone: '+90 506 177 88 51',
  phoneHref: 'tel:+905061778851',
  address: ['Çalca OSB 1. Cadde, Tasarım Teknokent A.Ş.,', 'No: 1/3, İç Kapı No: 227,', 'Merkez / Kütahya'],
  streetAddress: 'Çalca OSB 1. Cadde, Tasarım Teknokent A.Ş., No: 1/3, İç Kapı No: 227',
}

// Prices from the original site's menu mock.
export const order = [
  { name: 'Lobster Bisque', qty: 1, price: 34 },
  { name: 'Pasta al Tartufo', qty: 1, price: 46 },
  { name: 'Wagyu Beef Steak', qty: 1, price: 89 },
]
