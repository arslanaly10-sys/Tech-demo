export type Lang = 'en' | 'tr'

export type ProductId = 'pay' | 'guest' | 'glutenot'

export interface Meta {
  title: string
  description: string
}

export interface QA {
  q: string
  a: string
}

export interface Feature {
  title: string
  body: string
}

export interface Step {
  title: string
  body: string
}

export interface Product {
  id: ProductId
  name: string
  status: string
  /** One line for cards and menus. */
  summary: string
  /** Paragraph for the home page tabs. */
  body: string
  /** Short bullet list for the home page tabs. */
  bullets: string[]
  /** Link out to the live product, if there is one. */
  href?: string
  domain: string
  image?: string
  imageAlt?: string
  page: {
    eyebrow: string
    h1: string
    lede: string
    intro: string[]
    stepsTitle: string
    steps: Step[]
    featuresTitle: string
    featureGroups: { title: string; items: Feature[] }[]
    audienceTitle: string
    audience: Feature[]
  }
}

export interface LegalDoc {
  title: string
  updated: string
  intro: string
  sections: { heading: string; body: string[]; list?: string[] }[]
}
