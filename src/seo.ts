// Builds the <head> tags for each language version. Used only at build time (scripts/prerender.mjs).
import type { Lang } from './types'
import { t } from './i18n'
import { template, templatePath, type TemplateId } from './i18n/templates'
import { service, servicePath, type ServiceId } from './i18n/services'
import { ARTICLES, article, articlePath, BLOG_INDEX } from './i18n/blog'
import type { Route } from './routes'

export const SITE = 'https://www.artcllick.ro'
export const PATHS: Record<Lang, string> = { en: '/', ro: '/ro/' }
const EMAIL = 'artclickon@outlook.com'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const num = (price: string) => price.replace(/[.,]/g, '')

export function head(lang: Lang, route: Route): string {
  if (route.kind === 'template') return templateHead(lang, route.id)
  if (route.kind === 'service') return serviceHead(lang, route.id)
  if (route.kind === 'blog') return blogHead()
  if (route.kind === 'article') return articleHead(route.slug)
  const i = t(lang)
  const m = i.meta
  const url = SITE + PATHS[lang]
  const other: Lang = lang === 'ro' ? 'en' : 'ro'

  const graph = [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE}/#business`,
      name: 'Artcllick',
      url: SITE + '/',
      logo: `${SITE}/apple-touch-icon.png`,
      image: `${SITE}/og-cover.jpg`,
      description: m.description,
      email: EMAIL,
      areaServed: lang === 'ro' ? ['RO', 'Worldwide'] : 'Worldwide',
      address: { '@type': 'PostalAddress', addressCountry: 'RO' },
      priceRange: '€459 – €2,990+',
      knowsLanguage: ['ro', 'en'],
      sameAs: [
        'https://dev.to/artcllick',
        'https://marketplace.visualstudio.com/items?itemName=artcllick-apps.clearburn',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: i.pkg.tag,
        itemListElement: [
          ...i.pkg.plans.map((p) => ({
            '@type': 'Offer',
            name: p.name,
            description: p.desc,
            priceSpecification: {
              '@type': p.from ? 'PriceSpecification' : 'UnitPriceSpecification',
              price: num(p.price),
              priceCurrency: 'EUR',
              ...(p.from ? { minPrice: num(p.price) } : {}),
            },
            itemOffered: { '@type': 'Service', name: `${p.name}: ${p.tagline}`, description: p.desc },
          })),
          {
            '@type': 'Offer',
            name: i.pkg.plus_h,
            description: i.pkg.plus_p,
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: i.pkg.plus_price,
              priceCurrency: 'EUR',
              unitText: 'MONTH',
            },
            itemOffered: { '@type': 'Service', name: i.pkg.plus_h, description: i.pkg.plus_p },
          },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: SITE + '/',
      name: 'Artcllick',
      inLanguage: ['en', 'ro'],
      publisher: { '@id': `${SITE}/#business` },
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: m.title,
      description: m.description,
      inLanguage: lang,
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#business` },
    },
    {
      '@type': 'VideoObject',
      '@id': `${url}#showreel`,
      name: 'Artcllick Showreel 2026',
      description: i.ui.reel_alt,
      thumbnailUrl: `${SITE}/video/showreel-poster.webp`,
      contentUrl: `${SITE}/video/showreel-720.mp4`,
      uploadDate: '2026-12-23',
      duration: 'PT50S',
      inLanguage: lang,
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: lang,
      mainEntity: i.faq.items.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]

  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')

  return `
    <title>${esc(m.title)}</title>
    <link rel="preload" as="image" href="/video/showreel-poster.webp" fetchpriority="high" />
    <meta name="description" content="${esc(m.description)}" />
    <meta name="author" content="Artcllick" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="en" href="${SITE}${PATHS.en}" />
    <link rel="alternate" hreflang="ro" href="${SITE}${PATHS.ro}" />
    <link rel="alternate" hreflang="x-default" href="${SITE}${PATHS.en}" />

    <meta property="og:type" content="website" />
    <meta property="og:locale" content="${m.og_locale}" />
    <meta property="og:locale:alternate" content="${t(other).meta.og_locale}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:site_name" content="Artcllick" />
    <meta property="og:title" content="${esc(m.og_title)}" />
    <meta property="og:description" content="${esc(m.og_description)}" />
    <meta property="og:image" content="${SITE}/og-cover.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(m.og_image_alt)}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(m.og_title)}" />
    <meta name="twitter:description" content="${esc(m.og_description)}" />
    <meta name="twitter:image" content="${SITE}/og-cover.jpg" />

    <script type="application/ld+json">${ld}</script>`
}

function templateHead(lang: Lang, id: TemplateId): string {
  const tp = template(lang, id)
  const other: Lang = lang === 'ro' ? 'en' : 'ro'
  const url = SITE + templatePath(lang, id)
  const home = SITE + PATHS[lang]
  const img = SITE + tp.image
  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: tp.title,
      description: tp.description,
      inLanguage: lang,
      isPartOf: { '@id': `${SITE}/#website` },
      primaryImageOfPage: { '@type': 'ImageObject', url: img },
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Artcllick', item: home },
        { '@type': 'ListItem', position: 2, name: tp.breadcrumb, item: url },
      ],
    },
    {
      '@type': 'CreativeWork',
      '@id': `${url}#template`,
      name: tp.h1,
      description: tp.description,
      genre: lang === 'ro' ? 'Șablon de site Webflow' : 'Webflow website template',
      keywords: tp.keywords.join(', '),
      image: img,
      url: tp.marketplaceUrl ?? tp.demoUrl,
      inLanguage: 'en',
      creator: { '@id': `${SITE}/#business` },
      publisher: { '@id': `${SITE}/#business` },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: lang,
      mainEntity: tp.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
  return `
    <title>${esc(tp.title)}</title>
    <meta name="description" content="${esc(tp.description)}" />
    <meta name="author" content="Artcllick" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="en" href="${SITE}${templatePath('en', id)}" />
    <link rel="alternate" hreflang="ro" href="${SITE}${templatePath('ro', id)}" />
    <link rel="alternate" hreflang="x-default" href="${SITE}${templatePath('en', id)}" />

    <meta property="og:type" content="article" />
    <meta property="og:locale" content="${t(lang).meta.og_locale}" />
    <meta property="og:locale:alternate" content="${t(other).meta.og_locale}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:site_name" content="Artcllick" />
    <meta property="og:title" content="${esc(tp.title)}" />
    <meta property="og:description" content="${esc(tp.description)}" />
    <meta property="og:image" content="${img}" />
    <meta property="og:image:width" content="1440" />
    <meta property="og:image:height" content="900" />
    <meta property="og:image:alt" content="${esc(tp.imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(tp.title)}" />
    <meta name="twitter:description" content="${esc(tp.description)}" />
    <meta name="twitter:image" content="${img}" />

    <script type="application/ld+json">${ld}</script>`
}

// ---------- shared head builder ----------
function build(o: {
  lang: Lang; title: string; description: string; url: string; ogType: string; image: string; imageAlt: string
  alternates?: { en: string; ro: string }; graph: unknown[]; extra?: string
}) {
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': o.graph }).replace(/</g, '\\u003c')
  const alt = o.alternates
    ? `
    <link rel="alternate" hreflang="en" href="${SITE}${o.alternates.en}" />
    <link rel="alternate" hreflang="ro" href="${SITE}${o.alternates.ro}" />
    <link rel="alternate" hreflang="x-default" href="${SITE}${o.alternates.en}" />`
    : ''
  return `
    <title>${esc(o.title)}</title>
    <meta name="description" content="${esc(o.description)}" />
    <meta name="author" content="Artcllick" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <link rel="canonical" href="${o.url}" />${alt}
    <meta property="og:type" content="${o.ogType}" />
    <meta property="og:locale" content="${t(o.lang).meta.og_locale}" />
    <meta property="og:url" content="${o.url}" />
    <meta property="og:site_name" content="Artcllick" />
    <meta property="og:title" content="${esc(o.title)}" />
    <meta property="og:description" content="${esc(o.description)}" />
    <meta property="og:image" content="${o.image}" />
    <meta property="og:image:alt" content="${esc(o.imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(o.title)}" />
    <meta name="twitter:description" content="${esc(o.description)}" />
    <meta name="twitter:image" content="${o.image}" />${o.extra ?? ''}
    <script type="application/ld+json">${ld}</script>`
}

const crumbs = (url: string, items: { name: string; item: string }[]) => ({
  '@type': 'BreadcrumbList',
  '@id': `${url}#breadcrumb`,
  itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: x.item })),
})
const faqLd = (url: string, lang: Lang, items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: lang,
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

function serviceHead(lang: Lang, id: ServiceId): string {
  const s = service(lang, id)
  const url = SITE + servicePath(lang, id)
  const price = s.priceFrom.replace(/[^0-9]/g, '')
  return build({
    lang, title: s.title, description: s.description, url, ogType: 'website',
    image: `${SITE}/og-cover.jpg`, imageAlt: s.h1,
    alternates: { en: servicePath('en', id), ro: servicePath('ro', id) },
    graph: [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: s.title, description: s.description, inLanguage: lang, isPartOf: { '@id': `${SITE}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` } },
      crumbs(url, [{ name: 'Artcllick', item: SITE + PATHS[lang] }, { name: s.breadcrumb, item: url }]),
      {
        '@type': 'Service', '@id': `${url}#service`, name: s.h1, serviceType: s.serviceType, description: s.description,
        provider: { '@id': `${SITE}/#business` }, areaServed: lang === 'ro' ? 'RO' : 'Worldwide',
        offers: { '@type': 'Offer', priceSpecification: { '@type': 'PriceSpecification', minPrice: price, priceCurrency: 'EUR' }, url },
      },
      faqLd(url, lang, s.faq),
    ],
  })
}

function blogHead(): string {
  const url = SITE + BLOG_INDEX
  const title = 'Blog Artcllick: ghiduri pentru site, SEO și Google în 2026'
  const description = 'Ghiduri practice pentru antreprenori: cât costă un site în 2026, cum apari pe Google Maps, WordPress sau Webflow, SEO pentru firme mici și căutarea cu AI.'
  return build({
    lang: 'ro', title, description, url, ogType: 'website', image: `${SITE}/og-cover.jpg`, imageAlt: title,
    graph: [
      { '@type': 'CollectionPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: 'ro', isPartOf: { '@id': `${SITE}/#website` } },
      crumbs(url, [{ name: 'Artcllick', item: SITE + '/ro/' }, { name: 'Blog', item: url }]),
      { '@type': 'ItemList', itemListElement: ARTICLES.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + articlePath(a.slug), name: a.h1 })) },
    ],
  })
}

function articleHead(slug: string): string {
  const a = article(slug)!
  const url = SITE + articlePath(slug)
  const image = SITE + (a.image ?? '/og-cover.jpg')
  const graph: unknown[] = [
    {
      '@type': 'BlogPosting', '@id': `${url}#article`, mainEntityOfPage: url, headline: a.h1, description: a.description,
      datePublished: a.published, dateModified: a.modified, inLanguage: 'ro', image,
      author: { '@type': 'Organization', name: 'Artcllick', url: SITE + '/' }, publisher: { '@id': `${SITE}/#business` },
      articleSection: a.category, wordCount: undefined,
    },
    crumbs(url, [{ name: 'Artcllick', item: SITE + '/ro/' }, { name: 'Blog', item: SITE + BLOG_INDEX }, { name: a.h1, item: url }]),
  ]
  if (a.faq?.length) graph.push(faqLd(url, 'ro', a.faq))
  return build({
    lang: 'ro', title: a.title, description: a.description, url, ogType: 'article', image, imageAlt: a.h1, graph,
    extra: `
    <meta property="article:published_time" content="${a.published}" />
    <meta property="article:modified_time" content="${a.modified}" />`,
  })
}
