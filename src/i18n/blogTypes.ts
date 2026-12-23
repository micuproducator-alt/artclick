// Blog articles (Romanian). Strings may contain simple inline HTML: <strong>, <em>, <a href="...">.
export type Block =
  | { p: string }
  | { h3: string }
  | { ul: string[] }
  | { ol: string[] }
  | { table: { head: string[]; rows: string[][]; caption?: string } }
  | { note: string }

export interface Article {
  slug: string // file name without .html, served at /blog/<slug>.html
  title: string // <title>
  description: string // meta description
  h1: string
  category: string
  published: string // ISO date
  modified: string // ISO date
  readMin: number
  intro: string
  sections: { h2: string; blocks: Block[] }[]
  faq?: { q: string; a: string }[]
  sources?: { label: string; url: string }[]
  related?: string[]
  /** internal pages this article should push (anchor text + url) */
  links?: { label: string; href: string }[]
  image?: string
}
