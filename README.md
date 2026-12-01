# Sumeratech website (redesign)

A modern rebuild of [sumeratech.com](https://www.sumeratech.com/), with all content carried over from the live site in English and Turkish.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (design tokens in `src/index.css`)
- [Motion](https://motion.dev) for the hero order flow and small transitions (loaded through `LazyMotion`)
- [Phosphor Icons](https://phosphoricons.com)

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Where things live

| Path | What |
| --- | --- |
| `src/content.ts` | Every piece of copy, EN and TR. Edit text here. |
| `src/i18n.tsx` | Language switch (`?lang=tr`, saved choice, or browser language). |
| `src/components/OrderFlow.tsx` | Hero: a live order ticket moving through QR, kitchen, waiter, iyzico, and Paraşüt. |
| `src/components/*` | One file per page section. |
| `public/brand`, `public/product-visuals`, `public/founder` | Images from the current site, converted to WebP. |

## Design notes

- **Palette:** brand navy `#060D1E`, porcelain `#F1F4F8`, signal cyan `#3FD0E6`, action blue `#2F6BFF`. Each product has its own accent: Pay is cyan, Guest is lilac `#A99BFF`, Glutenot is wheat `#E2B25A`.
- **Type:** Unbounded (display, matches the wide chrome wordmark), Onest (body), JetBrains Mono (receipt details only). All three cover Turkish characters.
- **Reference patterns:** spotlight cards (React Bits) and the closing call to action drawn as an order ticket.
- **Navbar (navbar.gallery research):** Products mega menu, dismissible announcement strip, scroll-spy, full-screen mobile menu.
- **Calls to action (cta.gallery research):** one name everywhere ("Book a demo"), a mid-page band after the products, "what happens next" steps and one-tap industry chips on the demo form, a one-field Glutenot early-access signup, and a sticky mobile button that hides where the same action is already visible.

## Still to do

- **Forms:** there is no backend yet, so the demo form and the Glutenot signup open the visitor's mail app with the request filled in to `info@sumeratech.com`. Hook it to a form endpoint (Formspree, Resend, a Supabase function, etc.) when one exists.
- **Legal links:** Privacy Policy, KVKK, Terms, and Cookie Policy point to `#`, as on the current site.
- **Analytics:** Google Analytics (`G-B2XVS12C0H`) runs with Consent Mode v2, and the cookie banner grants or denies analytics.
