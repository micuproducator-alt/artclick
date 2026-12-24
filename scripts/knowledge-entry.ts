// Collects the site's own texts into a compact brief for the chat assistant (api/chat.ts).
import { en, ro } from '../src/i18n'
import { service, SERVICE_IDS, servicePath } from '../src/i18n/services'
import { template, TEMPLATE_IDS, templatePath } from '../src/i18n/templates'
import type { Lang } from '../src/types'

const strip = (v: unknown): unknown =>
  typeof v === 'string' ? v.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
  : Array.isArray(v) ? v.map(strip)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([k]) => !/^(icon|image|img|svg|alt|cls|color)$/i.test(k)).map(([k, x]) => [k, strip(x)]))
  : v

function brief(lang: Lang) {
  const d = lang === 'ro' ? ro : en
  return strip({
    positioning: { headline: d.h1, intro: d.hero_p, for_who: d.for_who, proof: d.proof_items, promises: d.promises },
    services: d.svc_bento,
    service_pages: SERVICE_IDS.map(id => ({ ...service(lang, id), url: servicePath(lang, id) })),
    packages: d.pkg,
    why_us: { title: d.why_h2, text: d.why_p, cards: d.why_cards },
    process: d.proc_steps_ext,
    faq: d.faq,
    projects: d.work_cards,
    templates: TEMPLATE_IDS.map(id => { const t = template(lang, id); return { name: t.name ?? id, h1: (t as any).h1, lead: (t as any).lead, url: templatePath(lang, id) } }),
    contact: { email: 'artclickon@outlook.com', footer: d.footer_contact_title, location: d.footer_location, reply_time: lang === 'ro' ? 'răspuns în cel mult 24 de ore' : 'reply within 24 hours' },
  })
}

console.log(JSON.stringify({ ro: brief('ro'), en: brief('en') }))
