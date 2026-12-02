# Sumeratech website (redesign)

A modern rebuild of [sumeratech.com](https://www.sumeratech.com/) in English and Turkish. Every page is pre-rendered to static HTML for search engines, then becomes a React app in the browser.

## Stack

- Vite + React 19 + TypeScript, React Router
- Tailwind CSS v4 (design tokens in `src/index.css`)
- [Motion](https://motion.dev) (loaded through `LazyMotion`)
- [Phosphor Icons](https://phosphoricons.com)
- [Magic UI](https://magicui.design) components (MIT), adapted in `src/components/magicui/`

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check, build, pre-render every page into dist/
```

`npm run build` builds the client, builds a server bundle from `src/entry-server.tsx`, and runs `scripts/prerender.mjs`. That script writes one HTML file per page and language, plus `404.html`, `sitemap.xml` and `robots.txt`.

## Pages

| Page | English | Turkish |
| --- | --- | --- |
| Home | `/` | `/tr` |
| Products | `/products` | `/tr/urunler` |
| Sumeratech Pay | `/products/sumeratech-pay` | `/tr/urunler/sumeratech-pay` |
| Sumeratech Guest | `/products/sumeratech-guest` | `/tr/urunler/sumeratech-guest` |
| Glutenot | `/products/glutenot` | `/tr/urunler/glutenot` |
| Platform | `/platform` | `/tr/platform` |
| Company | `/company` | `/tr/sirket` |
| Careers | `/careers` | `/tr/kariyer` |
| FAQ | `/faq` | `/tr/sss` |
| Contact / demo | `/contact` | `/tr/iletisim` |
| Privacy, KVKK, Terms, Cookies | `/privacy` `/kvkk` `/terms` `/cookies` | `/tr/gizlilik-politikasi` `/tr/kvkk` `/tr/kullanim-kosullari` `/tr/cerez-politikasi` |

The URLs are defined in `src/routes.ts`. To add a page, add it there, add its `meta` and copy in both content files, and add a case in `src/App.tsx`.

## Where things live

| Path | What |
| --- | --- |
| `src/content/en.ts`, `src/content/tr.ts` | All copy, including each page's SEO title and description. Edit text here. |
| `src/seo.ts` | Head tags: canonical URL, hreflang, Open Graph and JSON-LD (Organization, WebPage, BreadcrumbList, SoftwareApplication, FAQPage). |
| `src/pages/*` | One file per page. `ProductPage.tsx` is the template for all three products. |
| `src/components/*` | Sections shared between pages. |
| `src/components/magicui/*` | Border Beam, Marquee, Animated Shiny Text, Dot Pattern, Bento Grid. |

## Animated logo

`src/components/logo/AnimatedLogo.tsx` is the supplied `Sumeratech_Animated_Logo.html` rebuilt as a React component (data in `logoData.ts`, keyframes in `index.css` under `.stl-*`). Variants: `lockup` (hero, with the tagline), `full` (both taglines), `horizontal` (navbar, footer) and `mark` (icon only). Props: `animate={false}` renders the finished logo, `sparks` and `glow` turn the gold effects on or off. Reduced-motion users always get the finished logo.

## Chatbot

- **Widget:** `src/components/ChatWidget.tsx`, bottom-right on every page, English and Turkish.
- **Endpoint:** `api/chat.ts` (Vercel Function). Streams answers from Claude (`claude-opus-5-5`, low effort, refusal fallbacks on). Set `CHAT_MODEL` to use a different model.
- **Knowledge:** the bot answers only from the site's own content. `scripts/gen-knowledge.ts` builds its instructions from `src/content` into `api/_knowledge.ts` on every build, and that prompt is cached between requests.
- **Setup:** add `ANTHROPIC_API_KEY` in Vercel → Project → Settings → Environment Variables, then redeploy. Until then the endpoint returns 503 and the widget answers from the FAQ instead.
- **Limits:** messages are capped at 1,500 characters, 20 turns and 12,000 characters in total, and there is a best-effort limit of 30 requests per 10 minutes per IP. For a hard cap, move that counter into a shared store such as Vercel KV.

## Photo credits

The home page strip (`public/marquee/`) mixes crops of Sumeratech's own product visuals with free photos from [Pexels](https://www.pexels.com/license/) (free for commercial use, no attribution required; credited here anyway):

| File | Pexels photo |
| --- | --- |
| `kitchen-screen.webp` | https://www.pexels.com/photo/15671274/ |
| `busy-service.webp` | https://www.pexels.com/photo/27101539/ |
| `card-terminal.webp` | https://www.pexels.com/photo/5239818/ |
| `counter-order.webp` | https://www.pexels.com/photo/5779819/ |
| `cafe.webp` | https://www.pexels.com/photo/29517898/ |
| `reception.webp` | https://www.pexels.com/photo/7821349/ |

All other strip images are cropped from `public/product-visuals/`.

The product sections' audience photos (`public/photos/`, listed in `audiencePhotos` in `src/productMeta.ts`) use these Pexels photos, plus crops of the product visuals:

| File | Pexels photo |
| --- | --- |
| `pay-restaurants.webp` | https://www.pexels.com/photo/32481976/ |
| `pay-hotels.webp` | https://www.pexels.com/photo/6876590/ |
| `pay-service.webp` | https://www.pexels.com/photo/5779819/ |
| `guest-hotels.webp` | https://www.pexels.com/photo/31231176/ |
| `glutenot-friends.webp` | https://www.pexels.com/photo/5779599/ |
| `glutenot-restaurants.webp` | https://www.pexels.com/photo/15671378/ |

## SEO

- One H1 per page, titles and descriptions written per page and language.
- `hreflang` pairs on every page and in `sitemap.xml`. Canonical URLs point to `https://www.sumeratech.com` (`SITE_URL` in `src/routes.ts`), so this demo deployment is not indexed as a duplicate.
- FAQ answers stay in the HTML even when collapsed, and are marked up as `FAQPage`.
- Copy is built from facts on the current site only: no invented customers, numbers, prices or certifications.

## Design notes

- **Palette:** brand navy `#060D1E`, porcelain `#F1F4F8`, signal cyan `#3FD0E6`, action blue `#2F6BFF`. Product accents: Pay cyan, Guest lilac `#A99BFF`, Glutenot wheat `#E2B25A`.
- **Type:** Unbounded (display), Onest (body), JetBrains Mono (receipt details only). All cover Turkish characters.
- **Navbar (navbar.gallery research):** Products mega menu, announcement strip, current-page highlight, full-screen mobile menu.
- **Calls to action (cta.gallery research):** one name everywhere ("Book a demo" / "Demo planla"), a mid-page band, "what happens next" steps and industry chips on the demo form, a one-field Glutenot signup, and a sticky mobile button.

## Still to do before launch

- **Legal review:** the Privacy, KVKK, Terms and Cookie pages are drafts based on what the website actually does. Have a lawyer review them before going live.
- **Forms:** there is no backend yet, so the demo form and the Glutenot signup open the visitor's mail app with the request filled in to `info@sumeratech.com`. Connect a form endpoint when one exists.
- **Analytics:** Google Analytics (`G-B2XVS12C0H`) runs with Consent Mode v2. The cookie banner and the footer "Cookie settings" link grant or deny analytics.
