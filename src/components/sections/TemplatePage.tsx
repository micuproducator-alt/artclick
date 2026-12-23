import { useLang } from '../../context/LangContext'
import { useModal } from '../../context/ModalContext'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import RevealText from '../ui/RevealText'
import Tag from '../ui/Tag'
import MagneticBtn from '../ui/MagneticBtn'
import BrowserFrame from '../ui/BrowserFrame'
import { template, templateCommon, templatePath, TEMPLATE_IDS, type TemplateId } from '../../i18n/templates'
import { article, articlePath } from '../../i18n/blog'

const GUIDE: Record<TemplateId, string> = { kindcare: 'site-pentru-clinica-medicala-2026', ardenstone: 'site-firma-constructii-2026', kensington: 'site-agentie-imobiliara-2026' }

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="flex-shrink-0 mt-[4px]">
    <path d="M2 6L5 9L10 3" style={{ stroke: 'rgb(var(--c-accent))' }} strokeWidth="1.7" strokeLinecap="round" />
  </svg>
)
const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

export default function TemplatePage({ id }: { id: TemplateId }) {
  const { lang } = useLang()
  const { openQuote } = useModal()
  const t = template(lang, id)
  const c = templateCommon(lang)
  const home = lang === 'ro' ? '/ro/' : '/'
  const r1 = useScrollReveal<HTMLDivElement>()
  const r2 = useScrollReveal<HTMLDivElement>()
  const r3 = useScrollReveal<HTMLDivElement>()
  const r4 = useScrollReveal<HTMLDivElement>()
  const others = TEMPLATE_IDS.filter((x) => x !== id)

  return (
    <>
      {/* Hero */}
      <section className="on-dark bg-bg relative z-10 overflow-hidden pt-[110px] pb-10 md:pt-[140px] md:pb-16">
        <div aria-hidden="true" className="hero-grid absolute inset-0 pointer-events-none" />
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_50%_at_75%_30%,rgb(var(--c-accent)/0.08),transparent_70%)]" />
        <div className="wrap relative">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-[12.5px] text-ink-dim">
              <li><a href={home} className="hover:text-mint transition-colors">Artcllick</a></li>
              <li aria-hidden="true">/</li>
              <li><a href={`${home}#work`} className="hover:text-mint transition-colors">{c.hub}</a></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">{t.breadcrumb}</li>
            </ol>
          </nav>

          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14 items-center">
            <div>
              <Tag>{t.eyebrow}</Tag>
              <h1 className="font-bricolage font-bold leading-[1.08] tracking-[-0.03em] text-ink" style={{ fontSize: 'clamp(30px, 4vw, 50px)' }}>
                {t.h1}
              </h1>
              <p className="text-[15px] md:text-[17px] text-ink-dim leading-[1.7] mt-5 max-w-[560px]">{t.lead}</p>
              <div className="flex flex-col xs:flex-row gap-3 mt-8">
                <MagneticBtn onClick={() => openQuote(t.breadcrumb)} className="w-full xs:w-auto justify-center">{t.ctaCustom}</MagneticBtn>
                <a href={t.demoUrl} target="_blank" rel="noopener"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-[14.5px] font-semibold
                    bg-white/[0.03] border border-white/15 text-ink hover:border-white/30 hover:bg-white/[0.06] transition-colors">
                  {t.demoLabel} <Arrow />
                </a>
              </div>
              {lang === 'ro' && (
                <p className="mt-5 text-[13.5px] text-ink-dim">
                  Ghid: <a href={articlePath(GUIDE[id])} className="text-mint underline underline-offset-4">{article(GUIDE[id])?.h1}</a>
                </p>
              )}
              {t.marketplaceLabel && (
                <p className="mt-5 inline-flex items-center gap-2 text-[12.5px] text-mint font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-signal" /> {t.marketplaceLabel}
                </p>
              )}
            </div>
            <a href={t.demoUrl} target="_blank" rel="noopener" className="group block">
              <span className="sr-only">{t.demoLabel}</span>
              <BrowserFrame src={t.image} alt={t.imageAlt} url={t.demoUrl.replace(/^https:\/\//, '').replace(/\/$/, '')} eager
                className="transition-transform duration-500 group-hover:scale-[1.01] shadow-[0_40px_100px_-30px_rgb(var(--c-shadow)/0.35)]" />
            </a>
          </div>
        </div>
      </section>

      {/* Who it is for + built properly */}
      <section className="section-pad">
        <div ref={r1} className="reveal wrap grid grid-cols-1 md:grid-cols-2 gap-5">
          {[{ h: t.forH, items: t.forItems }, { h: t.featuresH, items: t.features }].map((b) => (
            <div key={b.h} className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-6 md:p-8">
              <h2 className="font-bricolage font-bold text-[22px] md:text-[26px] tracking-[-0.02em] text-ink mb-5">{b.h}</h2>
              <ul className="flex flex-col gap-3">
                {b.items.map((x) => (
                  <li key={x} className="flex gap-3 text-[14.5px] text-ink-dim leading-[1.6]"><Check /><span>{x}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Sections included */}
      <section className="section-pad bg-bg-2">
        <div className="wrap">
          <RevealText text={t.sectionsH} as="h2" className="font-bricolage font-bold text-[clamp(24px,3.6vw,40px)] leading-[1.1] tracking-[-0.03em] mb-10" />
          <div ref={r2} className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {t.sections.map((s, i) => (
              <article key={s.h} className="glass-card rounded-2xl p-6 md:p-7">
                <span className="font-mono text-[11px] text-mint">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-bricolage font-semibold text-[18px] text-ink mt-3 mb-2 leading-[1.25]">{s.h}</h3>
                <p className="text-[13.5px] text-ink-dim leading-[1.65]">{s.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* We customise it */}
      <section className="section-pad">
        <div ref={r3} className="reveal wrap">
          <div className="on-dark bg-bg relative overflow-hidden rounded-[24px] border border-mint/30 p-7 sm:p-10 md:p-12 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-8 md:gap-12">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_0%_0%,rgb(var(--c-accent)/0.10),transparent_60%)]" />
            <div className="relative">
              <h2 className="font-bricolage font-bold text-[26px] md:text-[32px] tracking-[-0.02em] text-ink">{t.customH}</h2>
              <p className="text-[14.5px] text-ink-dim leading-[1.7] mt-4">{t.customP}</p>
              <div className="flex flex-col xs:flex-row gap-3 mt-7">
                <MagneticBtn onClick={() => openQuote(t.breadcrumb)} className="w-full xs:w-auto justify-center">{t.ctaCustom}</MagneticBtn>
                <a href={`${home}#pricing`} className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-[14px] font-medium text-mint hover:underline underline-offset-4">
                  {c.seePricing} →
                </a>
              </div>
            </div>
            <ul className="relative flex flex-col gap-3 self-center">
              {t.customItems.map((x) => (
                <li key={x} className="flex gap-3 text-[14.5px] text-ink leading-[1.55]"><Check /><span>{x}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-bg-2">
        <div className="wrap grid grid-cols-1 md:grid-cols-[0.9fr_1.4fr] gap-10 md:gap-14">
          <h2 className="font-bricolage font-bold text-[clamp(24px,3.4vw,38px)] leading-[1.1] tracking-[-0.03em]">{c.faqH}</h2>
          <div ref={r4} className="reveal flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {t.faq.map((f, i) => (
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

      {/* Other templates: internal links help Google discover every page */}
      <section className="section-pad">
        <div className="wrap">
          <h2 className="font-bricolage font-bold text-[24px] md:text-[30px] tracking-[-0.02em] mb-8">{c.others}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {others.map((o) => {
              const ot = template(lang, o)
              return (
                <a key={o} href={templatePath(lang, o)} className="group block rounded-2xl border border-white/[0.08] bg-bg-2/80 p-4 sm:p-5 hover:border-mint/30 transition-colors">
                  <BrowserFrame src={ot.image} alt={ot.imageAlt} url={ot.demoUrl.replace(/^https:\/\//, '').replace(/\/$/, '')} />
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-dim mt-5">{ot.eyebrow}</p>
                  <h3 className="font-bricolage font-bold text-[19px] text-ink mt-2 leading-[1.2] group-hover:text-mint transition-colors">{ot.h1}</h3>
                </a>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
