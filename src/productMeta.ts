import { ForkKnifeIcon, BedIcon, GrainsIcon } from '@phosphor-icons/react'
import type { ProductId } from './content'

/** Per-product accent, shared by the navbar mega menu and the products section. */
export const accent: Record<ProductId, { dot: string; text: string; ring: string; soft: string }> = {
  pay: { dot: 'bg-signal', text: 'text-[#0b8fa3]', ring: 'ring-signal', soft: 'bg-signal/15' },
  guest: { dot: 'bg-lilac', text: 'text-[#6b5bd6]', ring: 'ring-lilac', soft: 'bg-lilac/20' },
  glutenot: { dot: 'bg-wheat', text: 'text-[#a3721a]', ring: 'ring-wheat', soft: 'bg-wheat/20' },
}

/** Icon colour for the same products on dark surfaces (navbar). */
export const onDark: Record<ProductId, string> = { pay: 'text-signal', guest: 'text-lilac', glutenot: 'text-wheat' }

export const productIcon ={ pay: ForkKnifeIcon, guest: BedIcon, glutenot: GrainsIcon }

export const isExternal = (href: string) => href.startsWith('http')

/**
 * Photos for each product's "Built for" cards, in the same order as
 * page.audience in the content files. Real photos: free Pexels images
 * (credited in the README) and crops of Sumeratech's own product visuals.
 */
export const audiencePhotos: Record<ProductId, string[]> = {
  pay: ['/photos/pay-restaurants.webp', '/photos/pay-hotels.webp', '/photos/pay-service.webp'],
  guest: ['/photos/guest-hotels.webp', '/photos/guest-housekeeping.webp', '/photos/guest-technical.webp'],
  glutenot: ['/photos/glutenot-people.webp', '/photos/glutenot-friends.webp', '/photos/glutenot-restaurants.webp'],
}
