import { useLang } from '../../context/LangContext'
import { useModal } from '../../context/ModalContext'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import RevealText from '../ui/RevealText'
import Tag from '../ui/Tag'
import MagneticBtn from '../ui/MagneticBtn'
import { service, servicePath, SERVICE_IDS, type ServiceId } from '../../i18n/services'
import { article } from '../../i18n/blog'
import { ArticleCard } from './BlogPages'
import type { Article } from '../../i18n/blogTypes'

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="flex-shrink-0 mt-[4px]">
    <path d="M2 6L5 9L10 3" style={{ stroke: 'rgb(var(--c-accent))' }} strokeWidth="1.7" strokeLinecap="round" />
  </svg>
)

export default function ServicePage({ id }: { id: ServiceId }) {
  const { lang } = useLang()
  const { openQuote } = useModal()
  const s = service(lang, id)
  const home = lang === 'ro' ? '/ro/' : '/'
  const r1 = useScrollReveal<HTMLDivElement>()
  const r2 = useScrollReveal<HTMLOListElement>()
  const articles = s.articles.map(article).filter(Boolean) as Article[]
  const others = SERVICE_IDS.filter((x) => x !== id)
  const L = lang === 'ro'
    ? { price: 'Preț', time: 'Termen', quote: 'Cere o ofertă', pricing: 'Vezi pachetele', faq: 'Întrebări frecvente', read: 'Ghiduri utile', more: 'Alte servicii' }
    : { price: 'Price', time: 'Timeline', quote: 'Get a quote', pricing: 'See the packages', faq: 'Frequently asked questions', read: 'Useful guides', more: 'Other services' }

  return (
    <>
      <section className="on-dark bg-bg relative z-10 overflow-hidden pt-[120px] pb-12 md:pt-[150px] md:pb-20">
        <div aria-hidden="true" className="hero-grid absolute inset-0 pointer-events-none" />
        <div className="wrap relative grid lg:grid-cols-[1.3fr_0.7fr] gap-10 items-end">
          <div>
            <nav aria-label="Breadcrumb" className="mb-6 text-[12.5px] text-ink-dim">
              <a href={home} className="hover:text-mint">Artcllick</a> <span aria-hidden="true">/</span> <span className="text-ink">{s.breadcrumb}</span>
            </nav>
            <Tag>{s.eyebrow}</Tag>
            <h1 className="font-bricolage font-bold leading-[1.06] tracking-[-0.03em] text-ink" style={{ fontSize: 'clamp(30px, 4.2vw, 52px)' }}>{s.h1}</h1>
            <p className="text-[15px] md:text-[17px] text-ink-dim leading-[1.7] mt-5 max-w-[620px]">{s.lead}</p>
            <div className="flex flex-col xs:flex-row gap-3 mt-8">
              <MagneticBtn onClick={() => openQuote(s.breadcrumb)} className="justify-center">{L.quote}</MagneticBtn>
              <a href={`${home}#pricing`} className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-white/25 text-ink font-semibold text-[14.5px] hover:border-white/50">{L.pricing}</a>
            </div>
          </div>
          <dl className="rounded-2xl border border-[var(--glass-border)] bg-bg-2 p-6 grid gap-4">
            <div><dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-dim">{L.price}</dt><dd className="font-bricolage font-bold text-[30px] text-ink leading-tight">{s.priceFrom}</dd><dd className="text-[13px] text-ink-dim">{s.priceNote}</dd></div>
            <div><dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-dim">{L.time}</dt><dd className="text-[16px] text-ink font-semibold">{s.delivery}</dd></div>
          </dl>
        </div>
      </section>

      <section className="section-pad">
        <div ref={r1} className="reveal wrap grid grid-cols-1 md:grid-cols-2 gap-5">
          {[{ h: s.forH, items: s.forItems }, { h: s.incH, items: s.incItems }].map((b) => (
            <div key={b.h} className="glass-card rounded-2xl p-6 md:p-8">
              <h2 className="font-bricolage font-bold text-[22px] md:text-[26px] tracking-[-0.02em] text-ink mb-5">{b.h}</h2>
              <ul className="flex flex-col gap-3">{b.items.map((x) => <li key={x} className="flex gap-3 text-[14.5px] text-ink-dim leading-[1.6]"><Check /><span>{x}</span></li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-bg-2">
        <div className="wrap">
          <RevealText text={s.stepsH} as="h2" className="font-bricolage font-bold text-[clamp(24px,3.6vw,40px)] leading-[1.1] tracking-[-0.03em] mb-10" />
          <ol ref={r2} className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {s.steps.map((st, i) => (
              <li key={st.h} className="glass-card rounded-2xl p-6">
                <span className="w-9 h-9 rounded-full bg-signal text-on-signal font-bold flex items-center justify-center">{i + 1}</span>
                <h3 className="font-bricolage font-semibold text-[18px] text-ink mt-4 mb-2">{st.h}</h3>
                <p className="text-[13.5px] text-ink-dim leading-[1.65]">{st.p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad">
        <div className="wrap grid grid-cols-1 md:grid-cols-[0.9fr_1.4fr] gap-10 md:gap-14">
          <h2 className="font-bricolage font-bold text-[clamp(24px,3.4vw,38px)] leading-[1.1] tracking-[-0.03em]">{L.faq}</h2>
          <div className="flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {s.faq.map((f, i) => (
              <details key={f.q} className="faq-item group" open={i === 0}>
                <summary className="flex items-start justify-between gap-6 py-5 cursor-pointer select-none">
                  <h3 className="font-bricolage font-semibold text-[16px] md:text-[18px] text-ink leading-[1.35] group-hover:text-mint transition-colors">{f.q}</h3>
                  <span className="faq-icon flex-shrink-0 w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-mint" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                  </span>
                </summary>
                <div className="faq-body"><div><p className="text-[14.5px] text-ink-dim leading-[1.75] pb-6 pr-10">{f.a}</p></div></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {articles.length > 0 && (
        <section className="section-pad bg-bg-2">
          <div className="wrap">
            <h2 className="font-bricolage font-bold text-[24px] md:text-[30px] tracking-[-0.02em] mb-8">{L.read}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">{articles.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
          </div>
        </section>
      )}

      <section className="section-pad">
        <div className="wrap">
          <h2 className="font-bricolage font-bold text-[22px] md:text-[26px] tracking-[-0.02em] mb-6">{L.more}</h2>
          <ul className="flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o}><a href={servicePath(lang, o)} className="inline-flex px-5 py-3 rounded-full border border-[var(--glass-border)] bg-card text-ink font-semibold text-[14.5px] hover:border-mint">{service(lang, o).breadcrumb} →</a></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
