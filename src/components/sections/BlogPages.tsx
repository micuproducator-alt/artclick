import { useModal } from '../../context/ModalContext'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import Tag from '../ui/Tag'
import MagneticBtn from '../ui/MagneticBtn'
import { ARTICLES, article, articlePath, formatDate, BLOG_INDEX } from '../../i18n/blog'
import type { Article, Block } from '../../i18n/blogTypes'

const html = (s: string) => ({ __html: s })

export function ArticleCard({ a }: { a: Article }) {
  return (
    <a href={articlePath(a.slug)} className="group glass-card rounded-2xl p-6 md:p-7 flex flex-col h-full">
      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-mint">{a.category} · {a.readMin} min</span>
      <h3 className="font-bricolage font-bold text-[19px] md:text-[21px] leading-[1.25] text-ink mt-3 group-hover:text-mint transition-colors">{a.h1}</h3>
      <p className="text-[14px] text-ink-dim leading-[1.65] mt-3 line-clamp-3">{a.description}</p>
      <span className="mt-auto pt-5 text-[13.5px] font-semibold text-mint inline-flex items-center gap-1.5">
        Citește articolul <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </a>
  )
}

/** "Guides" strip on the Romanian home page */
export function BlogTeaser() {
  const ref = useScrollReveal<HTMLDivElement>()
  return (
    <section className="section-pad" aria-labelledby="ghiduri">
      <div className="wrap">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <Tag>ghiduri 2026</Tag>
            <h2 id="ghiduri" className="font-bricolage font-bold text-[clamp(24px,3.6vw,40px)] leading-[1.1] tracking-[-0.03em]">Ghiduri pentru afacerea ta online</h2>
          </div>
          <a href={BLOG_INDEX} className="text-[14.5px] font-semibold text-mint underline underline-offset-4 hover:no-underline">Toate articolele</a>
        </div>
        <div ref={ref} className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ARTICLES.slice(0, 3).map((a) => <ArticleCard key={a.slug} a={a} />)}
        </div>
      </div>
    </section>
  )
}

export function BlogIndex() {
  const ref = useScrollReveal<HTMLDivElement>()
  return (
    <>
      <section className="on-dark bg-bg relative z-10 overflow-hidden pt-[120px] pb-14 md:pt-[150px] md:pb-20">
        <div aria-hidden="true" className="hero-grid absolute inset-0 pointer-events-none" />
        <div className="wrap relative">
          <nav aria-label="Breadcrumb" className="mb-6 text-[12.5px] text-ink-dim">
            <a href="/ro/" className="hover:text-mint">Artcllick</a> <span aria-hidden="true">/</span> <span className="text-ink">Blog</span>
          </nav>
          <h1 className="font-bricolage font-bold leading-[1.06] tracking-[-0.03em] text-ink max-w-[760px]" style={{ fontSize: 'clamp(32px, 4.4vw, 54px)' }}>
            Blog: ghiduri practice pentru site, SEO și Google în 2026
          </h1>
          <p className="text-[15px] md:text-[17px] text-ink-dim leading-[1.7] mt-5 max-w-[620px]">
            Răspunsuri clare la întrebările pe care ni le pun clienții: cât costă un site, cum apari pe Google Maps, ce platformă alegi și ce schimbă inteligența artificială în căutări.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div ref={ref} className="reveal wrap grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ARTICLES.map((a) => <ArticleCard key={a.slug} a={a} />)}
        </div>
      </section>
    </>
  )
}

function BlockView({ b }: { b: Block }) {
  if ('p' in b) return <p dangerouslySetInnerHTML={html(b.p)} />
  if ('h3' in b) return <h3>{b.h3}</h3>
  if ('ul' in b) return <ul>{b.ul.map((x, i) => <li key={i} dangerouslySetInnerHTML={html(x)} />)}</ul>
  if ('ol' in b) return <ol>{b.ol.map((x, i) => <li key={i} dangerouslySetInnerHTML={html(x)} />)}</ol>
  if ('note' in b) return <aside className="art-note" dangerouslySetInnerHTML={html(b.note)} />
  return (
    <div className="art-table" role="region" tabIndex={0} aria-label="Tabel">
      <table>
        <thead><tr>{b.table.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
        <tbody>{b.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

const slugify = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function ArticlePage({ slug }: { slug: string }) {
  const a = article(slug)!
  const { openModal } = useModal()
  const related = (a.related ?? []).map(article).filter(Boolean) as Article[]

  return (
    <>
      <section className="on-dark bg-bg relative z-10 overflow-hidden pt-[120px] pb-12 md:pt-[150px] md:pb-16">
        <div aria-hidden="true" className="hero-grid absolute inset-0 pointer-events-none" />
        <div className="wrap relative max-w-[860px]">
          <nav aria-label="Breadcrumb" className="mb-6 text-[12.5px] text-ink-dim">
            <a href="/ro/" className="hover:text-mint">Artcllick</a> <span aria-hidden="true">/</span>{' '}
            <a href={BLOG_INDEX} className="hover:text-mint">Blog</a> <span aria-hidden="true">/</span>{' '}
            <span className="text-ink">{a.category}</span>
          </nav>
          <h1 className="font-bricolage font-bold leading-[1.08] tracking-[-0.03em] text-ink" style={{ fontSize: 'clamp(30px, 4vw, 48px)' }}>{a.h1}</h1>
          <p className="mt-5 text-[13.5px] text-ink-dim">
            Actualizat pe <time dateTime={a.modified}>{formatDate(a.modified)}</time> · {a.readMin} min de citit · Echipa Artcllick
          </p>
        </div>
      </section>

      <article className="section-pad">
        <div className="wrap max-w-[860px]">
          <p className="art-lead">{a.intro}</p>

          <nav aria-label="Cuprins" className="art-toc">
            <p className="font-bricolage font-semibold text-ink text-[16px] mb-2">Cuprins</p>
            <ol>{a.sections.map((s) => <li key={s.h2}><a href={`#${slugify(s.h2)}`}>{s.h2}</a></li>)}</ol>
          </nav>

          <div className="art-body">
            {a.sections.map((s) => (
              <section key={s.h2} aria-labelledby={slugify(s.h2)}>
                <h2 id={slugify(s.h2)}>{s.h2}</h2>
                {s.blocks.map((b, i) => <BlockView key={i} b={b} />)}
              </section>
            ))}

            {a.faq && a.faq.length > 0 && (
              <section aria-labelledby="intrebari">
                <h2 id="intrebari">Întrebări frecvente</h2>
                {a.faq.map((f) => (
                  <div key={f.q} className="art-faq">
                    <h3>{f.q}</h3>
                    <p>{f.a}</p>
                  </div>
                ))}
              </section>
            )}
          </div>

          <div className="on-dark bg-bg rounded-[22px] p-7 md:p-10 mt-12 flex flex-col md:flex-row md:items-center gap-6 justify-between">
            <div>
              <p className="font-bricolage font-bold text-[22px] md:text-[26px] text-ink leading-[1.2]">Vrei un site care chiar aduce clienți?</p>
              <p className="text-ink-dim text-[14.5px] mt-2">Discuție gratuită de 30 de minute, fără obligații. Pachete de la 459 €.</p>
            </div>
            <div className="flex flex-col xs:flex-row gap-3 flex-shrink-0">
              <MagneticBtn onClick={() => openModal('quote')} className="justify-center">Cere o ofertă</MagneticBtn>
              <a href="/ro/#pricing" className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-white/25 text-ink font-semibold text-[14.5px] hover:border-white/50">Vezi prețurile</a>
            </div>
          </div>

          {a.sources && a.sources.length > 0 && (
            <section className="mt-12" aria-labelledby="surse">
              <h2 id="surse" className="font-bricolage font-semibold text-[18px] text-ink mb-3">Surse</h2>
              <ul className="art-sources">
                {a.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener">{s.label}</a></li>)}
              </ul>
            </section>
          )}

          {related.length > 0 && (
            <section className="mt-14" aria-labelledby="citeste">
              <h2 id="citeste" className="font-bricolage font-bold text-[22px] md:text-[26px] tracking-[-0.02em] mb-6">Citește și</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {related.slice(0, 2).map((r) => <ArticleCard key={r.slug} a={r} />)}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  )
}
