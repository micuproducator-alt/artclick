// Service landing pages, prerendered in both languages.
import type { Lang } from '../types'

export type ServiceId = 'website' | 'store' | 'seo'
export const SERVICE_IDS: ServiceId[] = ['website', 'store', 'seo']

export interface ServiceContent {
  slug: string
  title: string
  description: string
  breadcrumb: string
  eyebrow: string
  h1: string
  lead: string
  priceFrom: string
  priceNote: string
  delivery: string
  forH: string
  forItems: string[]
  incH: string
  incItems: string[]
  stepsH: string
  steps: { h: string; p: string }[]
  faq: { q: string; a: string }[]
  articles: string[] // blog slugs (Romanian articles)
  serviceType: string
}

const S: Record<Lang, Record<ServiceId, ServiceContent>> = {
  ro: {
    website: {
      slug: 'ro/servicii/creare-site-de-prezentare',
      title: 'Creare site de prezentare de la 459 €, gata în 7–10 zile',
      description: 'Creare site de prezentare pentru firme: adaptat pentru telefon, optimizat pentru Google, preț fix de la 459 €, gata în 7–10 zile.',
      breadcrumb: 'Creare site de prezentare',
      eyebrow: 'Serviciu · Site de prezentare',
      h1: 'Creare site de prezentare pentru firme, cu preț fix și SEO inclus',
      lead: 'Un site rapid și clar, care le spune clienților cine ești, ce oferi, cât costă și cum te contactează. Îl facem în Webflow sau React, îl optimizăm pentru Google și ți-l predăm cu tot cu domeniu și conturi.',
      priceFrom: 'de la 459 €',
      priceNote: 'preț final, plătit o singură dată',
      delivery: 'gata în 7–10 zile',
      forH: 'Pentru cine e potrivit',
      forItems: ['Firme mici și mijlocii fără site sau cu un site vechi', 'Cabinete, clinici, saloane, service-uri, firme de construcții', 'Consultanți și profesii liberale', 'Afaceri care vor clienți din Google, nu doar o carte de vizită online'],
      incH: 'Ce primești',
      incItems: ['Până la 5 pagini în Esențial, până la 8 în Profesional', 'Design adaptat pentru telefon, tabletă și calculator', 'Formular de contact, buton de WhatsApp, hartă', 'Titluri și descrieri pentru Google pe fiecare pagină, sitemap, Search Console', 'Date structurate pentru firmă și servicii', 'Acces să modifici singur textele și pozele', 'Domeniu conectat, conexiune securizată (HTTPS)', '1–3 luni de mentenanță gratuită'],
      stepsH: 'Cum lucrăm',
      steps: [
        { h: 'Discuție gratuită', p: '30 de minute în care aflăm ce face afacerea ta și ce îți dorești de la site.' },
        { h: 'Ofertă scrisă în 24 de ore', p: 'Cu paginile, termenul și prețul final.' },
        { h: 'Design și ajustări', p: 'Vezi site-ul pe o adresă de test și ceri modificări, cu runde incluse.' },
        { h: 'Lansare', p: 'Conectăm domeniul, înscriem site-ul la Google și îți predăm accesul.' },
      ],
      faq: [
        { q: 'Cât costă un site de prezentare?', a: 'Pachetul Esențial costă 459 €, Profesional 1.590 € (cu identitate vizuală nouă și blog), iar Premium pornește de la 2.990 €.' },
        { q: 'Cine scrie textele?', a: 'Ne trimiți informațiile de bază, iar noi te ajutăm cu structura și cu formulările pentru Google. La Profesional și Premium ne ocupăm noi de texte.' },
        { q: 'Site-ul e al meu?', a: 'Da. Domeniul, codul și conturile sunt pe numele tău.' },
      ],
      articles: ['cat-costa-un-site-in-romania-2026', 'wordpress-sau-site-custom-2026'],
      serviceType: 'Creare site de prezentare',
    },
    store: {
      slug: 'ro/servicii/creare-magazin-online',
      title: 'Creare magazin online Shopify sau WooCommerce, de la 599 €',
      description: 'Creare magazin online Shopify sau WooCommerce: plată cu cardul, livrare, facturare și pagini de produs optimizate pentru Google. De la 599 €.',
      breadcrumb: 'Creare magazin online',
      eyebrow: 'Serviciu · Magazin online',
      h1: 'Creare magazin online cu Shopify sau WooCommerce, gata să vândă',
      lead: 'Un magazin rapid pe telefon, cu checkout simplu, plăți cu cardul și livrare configurate, plus pagini de produs care apar în Google. Te ajutăm să alegi platforma potrivită pentru catalogul și bugetul tău.',
      priceFrom: 'de la 599 €',
      priceNote: 'ofertă finală după numărul de produse și integrări',
      delivery: 'gata în 2–6 săptămâni',
      forH: 'Pentru cine e potrivit',
      forItems: ['Producători locali și branduri mici', 'Magazine fizice care vor să vândă și online', 'Afaceri care vând deja pe Instagram sau marketplace-uri', 'Magazine vechi care se încarcă greu pe telefon'],
      incH: 'Ce primești',
      incItems: ['Magazin Shopify sau WooCommerce, adaptat brandului tău', 'Plată cu cardul și ramburs, livrare prin curier', 'Pagini de produs, categorii și filtre', 'Pagini legale: termeni, retur, confidențialitate (le completezi cu datele firmei)', 'SEO pentru categorii și produse, date structurate de produs', 'Instruire, ca să adaugi singur produse'],
      stepsH: 'Cum lucrăm',
      steps: [
        { h: 'Alegem platforma', p: 'Shopify pentru simplitate, WooCommerce pentru control și costuri lunare mici.' },
        { h: 'Structura și designul', p: 'Categorii, filtre, pagini de produs și checkout.' },
        { h: 'Plăți, livrare, facturare', p: 'Configurăm procesatorul de plăți, curierii și facturarea.' },
        { h: 'Lansare și instruire', p: 'Importăm produsele, testăm comenzile și îți arătăm cum lucrezi zilnic.' },
      ],
      faq: [
        { q: 'Shopify sau WooCommerce?', a: 'Shopify e mai simplu de folosit și de întreținut, dar are abonament lunar. WooCommerce e mai flexibil și poate fi mai ieftin lunar, dar are nevoie de mai multă întreținere.' },
        { q: 'Cât costă lunar un magazin online?', a: 'Depinde de platformă: abonamentul Shopify sau găzduirea WooCommerce, plus comisioanele procesatorului de plăți. Îți spunem exact în ofertă.' },
      ],
      articles: ['wordpress-sau-site-custom-2026', 'cat-costa-un-site-in-romania-2026'],
      serviceType: 'Creare magazin online',
    },
    seo: {
      slug: 'ro/servicii/optimizare-seo-google',
      title: 'Optimizare SEO și Google Business pentru firme, de la 149 €',
      description: 'Optimizare SEO pentru firme: audit tehnic, pagini de servicii, Google Business Profile, date structurate și vizibilitate în AI Overviews.',
      breadcrumb: 'Optimizare SEO și Google',
      eyebrow: 'Serviciu · SEO și Google Business',
      h1: 'Optimizare SEO și Google Business, ca să te găsească clienții din zona ta',
      lead: 'Facem site-ul tău ușor de găsit în Google, pe Google Maps și în rezumatele AI: partea tehnică, pagini pentru fiecare serviciu, profilul Google Business și un plan clar de conținut.',
      priceFrom: 'de la 149 €',
      priceNote: 'audit și optimizare inițială; abonament lunar opțional',
      delivery: 'audit în 5–7 zile',
      forH: 'Pentru cine e potrivit',
      forItems: ['Firme care au site, dar nu primesc cereri din Google', 'Afaceri locale care nu apar pe Google Maps', 'Site-uri care au pierdut poziții sau trafic', 'Firme care vor să fie recomandate și de asistenții AI'],
      incH: 'Ce primești',
      incItems: ['Audit tehnic: viteză, indexare, erori din Search Console', 'Cuvinte cheie cu intenție de cumpărare, pentru zona ta', 'Titluri, descrieri și structură optimizate pe fiecare pagină', 'Date structurate pentru firmă, servicii și întrebări frecvente', 'Google Business Profile complet și optimizat', 'Raport cu ce am făcut și pașii următori'],
      stepsH: 'Cum lucrăm',
      steps: [
        { h: 'Audit', p: 'Analizăm site-ul, Search Console și concurența din zona ta.' },
        { h: 'Plan', p: 'Îți spunem ce reparăm, în ce ordine și ce rezultate să aștepți.' },
        { h: 'Implementare', p: 'Reparăm partea tehnică, optimizăm paginile și profilul Google Business.' },
        { h: 'Măsurare', p: 'Urmărim afișările, click-urile și cererile primite, lună de lună.' },
      ],
      faq: [
        { q: 'În cât timp văd rezultate?', a: 'Pentru căutări locale cu concurență mică, de obicei în 4–8 săptămâni de la indexare. Pentru căutări competitive, în 3–6 luni.' },
        { q: 'Garantați primul loc în Google?', a: 'Nu, și nimeni serios nu poate garanta asta. Garantăm lucrările făcute și raportăm transparent rezultatele.' },
      ],
      articles: ['seo-pentru-imm-uri-romania', 'google-business-profile-ghid-2026', 'cum-apari-in-chatgpt-si-ai-overviews-2026'],
      serviceType: 'Optimizare SEO',
    },
  },
  en: {
    website: {
      slug: 'services/website-design',
      title: 'Business Website Design from €459, Ready in 7–10 Days',
      description: 'Business website design: mobile-first, optimised for Google, fixed price from €459, ready in 7–10 days. You own the site and the domain.',
      breadcrumb: 'Business website design',
      eyebrow: 'Service · Business websites',
      h1: 'Business website design with a fixed price and SEO included',
      lead: 'A fast, clear website that tells customers who you are, what you offer, what it costs and how to reach you. Built in Webflow or React, optimised for Google and handed over with your domain and accounts.',
      priceFrom: 'from €459',
      priceNote: 'final price, one-time payment',
      delivery: 'ready in 7–10 days',
      forH: 'Who it is for',
      forItems: ['Small and growing businesses without a website, or with an outdated one', 'Clinics, salons, builders, consultants and service businesses', 'Companies that want enquiries from Google, not just an online business card'],
      incH: 'What you get',
      incItems: ['Up to 5 pages (Essential) or 8 pages (Professional)', 'Responsive design for phone, tablet and desktop', 'Contact form, WhatsApp button and map', 'Page titles and descriptions, sitemap and Search Console setup', 'Structured data for your business and services', 'Access to edit your own text and photos', 'Your domain connected with HTTPS', '1–3 months of free maintenance'],
      stepsH: 'How we work',
      steps: [
        { h: 'Free call', p: '30 minutes to understand your business and what the site must achieve.' },
        { h: 'Written proposal in 24 hours', p: 'Pages, timeline and the final price.' },
        { h: 'Design and revisions', p: 'You review the site on a test address, with revision rounds included.' },
        { h: 'Launch', p: 'We connect your domain, submit the site to Google and hand over access.' },
      ],
      faq: [
        { q: 'How much does a business website cost?', a: 'Essential is €459, Professional €1,590 (with a new visual identity and a blog) and Premium starts at €2,990.' },
        { q: 'Do I own the website?', a: 'Yes. The domain, the code and all accounts are in your name.' },
      ],
      articles: [],
      serviceType: 'Website design',
    },
    store: {
      slug: 'services/online-store-development',
      title: 'Online Store Development: Shopify or WooCommerce, from €599',
      description: 'Online store development with Shopify or WooCommerce: card payments, shipping, product pages optimised for Google and a fast mobile checkout. From €599.',
      breadcrumb: 'Online store development',
      eyebrow: 'Service · Online stores',
      h1: 'Online store development with Shopify or WooCommerce, built to sell',
      lead: 'A store that is fast on mobile, with a simple checkout, card payments and shipping set up, and product pages that rank in Google. We help you choose the right platform for your catalogue and budget.',
      priceFrom: 'from €599',
      priceNote: 'final quote depends on products and integrations',
      delivery: 'ready in 2–6 weeks',
      forH: 'Who it is for',
      forItems: ['Small brands and local producers', 'Physical shops that want to sell online', 'Businesses already selling on Instagram or marketplaces', 'Old stores that load slowly on mobile'],
      incH: 'What you get',
      incItems: ['A Shopify or WooCommerce store in your brand', 'Card payments and shipping set up', 'Product pages, categories and filters', 'Legal pages structure (terms, returns, privacy)', 'SEO for categories and products, product structured data', 'Training so you can add products yourself'],
      stepsH: 'How we work',
      steps: [
        { h: 'Choose the platform', p: 'Shopify for simplicity, WooCommerce for control and low monthly costs.' },
        { h: 'Structure and design', p: 'Categories, filters, product pages and checkout.' },
        { h: 'Payments and shipping', p: 'Payment provider, couriers and invoicing configured.' },
        { h: 'Launch and training', p: 'Products imported, test orders placed, and a walkthrough of your daily workflow.' },
      ],
      faq: [
        { q: 'Shopify or WooCommerce?', a: 'Shopify is easier to use and maintain but has a monthly subscription. WooCommerce is more flexible and can be cheaper monthly, but needs more maintenance.' },
      ],
      articles: [],
      serviceType: 'E-commerce development',
    },
    seo: {
      slug: 'services/seo-google',
      title: 'Local SEO & Google Business Profile Optimization from €149',
      description: 'Local SEO for small businesses: technical audit, service pages, Google Business Profile, structured data and visibility in Google AI Overviews. From €149.',
      breadcrumb: 'SEO & Google Business',
      eyebrow: 'Service · SEO',
      h1: 'Local SEO and Google Business Profile optimization for small businesses',
      lead: 'We make your website easy to find in Google, on Google Maps and in AI summaries: technical fixes, a page for every service, your Google Business Profile and a clear content plan.',
      priceFrom: 'from €149',
      priceNote: 'audit and initial optimization; monthly plan optional',
      delivery: 'audit in 5–7 days',
      forH: 'Who it is for',
      forItems: ['Businesses with a website that brings no enquiries', 'Local businesses missing from Google Maps', 'Sites that lost rankings or traffic', 'Companies that want to be recommended by AI assistants'],
      incH: 'What you get',
      incItems: ['Technical audit: speed, indexing, Search Console errors', 'Keywords with buying intent for your area', 'Optimised titles, descriptions and page structure', 'Structured data for your business, services and FAQ', 'A complete, optimised Google Business Profile', 'A report with what we did and the next steps'],
      stepsH: 'How we work',
      steps: [
        { h: 'Audit', p: 'We analyse your site, Search Console and local competitors.' },
        { h: 'Plan', p: 'What we fix, in which order and what to expect.' },
        { h: 'Implementation', p: 'Technical fixes, page optimization and Google Business Profile.' },
        { h: 'Measurement', p: 'Impressions, clicks and enquiries, month by month.' },
      ],
      faq: [
        { q: 'Do you guarantee the first position in Google?', a: 'No, and nobody serious can. We guarantee the work and report results transparently.' },
      ],
      articles: [],
      serviceType: 'Search engine optimization',
    },
  },
}

export const service = (lang: Lang, id: ServiceId) => S[lang][id]
export const servicePath = (lang: Lang, id: ServiceId) => `/${S[lang][id].slug}/`
export function serviceFromPath(path: string): { lang: Lang; id: ServiceId } | null {
  const clean = path.replace(/\/+$/, '')
  for (const lang of ['en', 'ro'] as Lang[]) for (const id of SERVICE_IDS) if (clean === `/${S[lang][id].slug}`) return { lang, id }
  return null
}
