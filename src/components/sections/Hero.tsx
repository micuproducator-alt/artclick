import { Fragment, useEffect, useRef } from 'react'
import { useLang } from '../../context/LangContext'
import { useModal } from '../../context/ModalContext'
import { useCounter } from '../../hooks/useCounter'
import { useInView } from '../../hooks/useInView'
import MagneticBtn from '../ui/MagneticBtn'
import HeroShowreel from '../ui/HeroShowreel'
import { LoopArrow, Sparkle, SpinBadge, SquiggleArrow, WavyUnderline } from '../ui/Doodles'

const TOOLS = ['Webflow', 'React', 'Node.js', 'Shopify', 'WooCommerce', 'Figma', 'TypeScript', 'Vercel', 'Google Search Console', 'Google Business Profile']

function ProofItem({ num, unit, label }: { num: string; unit: string; label: string }) {
  const { display, ref } = useCounter(num)
  return (
    <div className="flex flex-col gap-1.5 px-4 md:px-6 py-5 md:py-6">
      <span ref={ref} className="font-bricolage font-bold text-[28px] md:text-[36px] text-ink leading-none tracking-[-0.03em]">
        {display}{unit && <small className="text-[14px] md:text-[16px] ml-1 font-bricolage text-ink-dim font-semibold">{unit}</small>}
      </span>
      <span className="text-[12.5px] md:text-[13.5px] text-ink-dim leading-snug">{label}</span>
    </div>
  )
}

/** Headline whose words come into focus one after another; the accent phrase gets a hand-drawn underline. */
function FocusH1({ html }: { html: string }) {
  const parts = html.split(/(<span[^>]*>.*?<\/span>)/g).filter(p => p.replace(/<br\/>/g, '').trim())
  let i = 0
  return (
    <h1 className="font-bricolage font-bold leading-[1.04] tracking-[-0.04em] mb-6 text-ink"
      style={{ fontSize: 'clamp(36px, 4.7vw, 64px)', maxWidth: 640 }}
      aria-label={html.replace(/<[^>]+>/g, '')}>
      {parts.map((part, pi) => {
        const accent = part.startsWith('<span')
        const text = accent ? part.replace(/<span[^>]*>(.*?)<\/span>/, '$1') : part.replace(/<br\/>/g, ' ')
        const list = text.split(' ').filter(Boolean)
        const words = list.map((w, wi) => {
          const last = accent && wi === list.length - 1
          return (
            <Fragment key={wi}>{wi > 0 && ' '}<span className={`bw${last ? ' relative' : ''}`} style={{ ['--i' as string]: i++ }} aria-hidden="true">
              {w}
              {last && <WavyUnderline className="absolute left-[-4%] -bottom-[0.1em] w-[108%] h-[0.24em]" delay={1.15} />}
            </span></Fragment>
          )
        })
        if (!accent) return (
          <Fragment key={pi}>{words}{' '}
            {pi === 0 && <SquiggleArrow className="inline-block align-middle w-[1.05em] h-[0.42em] ml-[0.08em] text-ink" delay={0.9} />}
            <br className="hidden sm:block" />
          </Fragment>
        )
        return <span key={pi} className="text-mint">{words}</span>
      })}
    </h1>
  )
}

export default function Hero() {
  const { i18n } = useLang()
  const { openModal } = useModal()
  const copyRef = useInView<HTMLDivElement>(0, 120)
  const collageRef = useInView<HTMLDivElement>(0, 250)
  const colA = useRef<HTMLDivElement>(null)
  const colB = useRef<HTMLDivElement>(null)
  const kind = i18n.work_cards.find(c => c.image?.includes('kindcare'))
  const arden = i18n.work_cards.find(c => c.image?.includes('ardenstone'))

  // gentle opposite drift of the two small tiles while scrolling (desktop only)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const desktop = window.matchMedia('(min-width: 992px)')
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = desktop.matches ? Math.min(window.scrollY, 700) : 0
        if (colA.current) colA.current.style.translate = `0 ${-y * 0.05}px`
        if (colB.current) colB.current.style.translate = `0 ${y * 0.08}px`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  const tileImg = (src: string, alt: string) => (
    <img src={src.replace('.webp', '-720.webp')} alt={alt} width={720} height={450} loading="eager" decoding="async"
      className="absolute inset-0 w-full h-full object-cover object-top" />
  )

  return (
    <section className="bg-bg relative z-10 overflow-hidden pt-[112px] pb-10 md:pt-[140px] md:pb-14">
      <div aria-hidden="true" className="sq-grid absolute inset-0 pointer-events-none" />

      <div className="wrap w-full relative z-10">
        <div className="grid lg:grid-cols-[1.08fr_1fr] gap-12 lg:gap-12 items-center">
          {/* Copy */}
          <div ref={copyRef}>
            <div className="pop inline-flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-full bg-card border border-[var(--glass-border)] text-[12.5px] font-medium text-ink mb-7 w-fit" style={{ ['--d' as string]: '0s' }}>
              <span className="w-6 h-6 rounded-full bg-[#6ee7a8] text-[#0f1f19] inline-flex items-center justify-center" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0f1f19] animate-pulse" />
              </span>
              {i18n.status}
            </div>

            <FocusH1 html={i18n.h1} />

            <p className="bw text-[15.5px] md:text-[17px] text-ink-dim max-w-[520px] mb-8 leading-[1.7]" style={{ ['--i' as string]: 6 }}>
              {i18n.hero_p}
            </p>

            <div className="bw flex flex-col xs:flex-row gap-3 mb-6" style={{ ['--i' as string]: 7 }}>
              <MagneticBtn onClick={() => openModal('quote')} className="w-full xs:w-auto justify-between xs:justify-center">{i18n.cta_start}</MagneticBtn>
              <MagneticBtn variant="ghost" onClick={() => openModal('projects')} className="w-full xs:w-auto justify-center">{i18n.cta_projects}</MagneticBtn>
            </div>

            <p className="bw text-[13.5px] text-ink-dim mb-5" style={{ ['--i' as string]: 8 }}>
              {i18n.hero_sub.split(' · ')[0]} · <a href="#pricing" className="text-ink font-semibold underline decoration-[#6ee7a8] decoration-2 underline-offset-4 hover:decoration-ink">{i18n.hero_sub.split(' · ')[1]}</a>
            </p>

            <div className="bw flex gap-x-5 gap-y-2 flex-wrap text-[13px] text-ink-dim" style={{ ['--i' as string]: 9 }}>
              {i18n.for_who.map((pill, i) => (
                <span key={i} className="inline-flex items-center gap-1.5">
                  <svg width="13" height="13" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2 6L5 9L10 3" style={{ stroke: 'rgb(var(--c-accent))' }} strokeWidth="1.8" strokeLinecap="round"/>
                  </svg>
                  {pill.replace(/^✓\s*/, '')}
                </span>
              ))}
            </div>
          </div>

          {/* Collage: showreel + two live templates */}
          <div ref={collageRef} className="relative lg:pl-4">
            <div className="tile relative aspect-[16/10] overflow-hidden bg-bg-2 shadow-[0_40px_90px_-40px_rgb(var(--c-shadow)/0.55)]" style={{ ['--d' as string]: '0.05s' }}>
              <HeroShowreel />
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <div ref={colA}>
                {kind && (
                  <a href={kind.page} className="tile group relative block aspect-[4/3] overflow-hidden bg-bg-2" style={{ ['--d' as string]: '0.3s' }}>
                    {tileImg(kind.image ?? '', kind.h)}
                    <span className="absolute left-2.5 bottom-2.5 px-2.5 py-1 rounded-full bg-card/95 text-[11.5px] font-semibold text-ink">Kindcare</span>
                  </a>
                )}
              </div>
              <div ref={colB} className="lg:mt-8">
                {arden && (
                  <a href={arden.page} className="tile group relative block aspect-[4/3] overflow-hidden bg-bg-2" style={{ ['--d' as string]: '0.45s' }}>
                    {tileImg(arden.image ?? '', arden.h)}
                    <span className="absolute left-2.5 bottom-2.5 px-2.5 py-1 rounded-full bg-card/95 text-[11.5px] font-semibold text-ink">Ardenstone</span>
                  </a>
                )}
              </div>
            </div>

            {/* rotating badge + small doodles */}
            <div className="pop absolute -left-8 top-[40%] hidden sm:block" style={{ ['--d' as string]: '1s' }}>
              <SpinBadge text={i18n.ui.hero_badge} />
            </div>
            <div className="pop absolute -top-4 left-6 lg:left-10 inline-flex items-center gap-2 px-3 py-2 rounded-2xl bg-card border border-[var(--glass-border)] shadow-[0_14px_30px_-18px_rgb(var(--c-shadow)/0.6)]" style={{ ['--d' as string]: '1.15s' }}>
              <span className="font-bricolage font-bold text-[20px] leading-none text-ink">{i18n.proof_items[0]?.num}</span>
              <span className="text-[12px] text-ink-dim leading-tight">{i18n.ui.hero_chip}</span>
            </div>
            <Sparkle className="absolute -right-3 top-[58%] w-7 h-7 text-ink hidden md:block" delay={1.3} />
            <LoopArrow className="absolute -left-14 -bottom-8 w-16 h-14 text-ink hidden lg:block" delay={1.4} />
          </div>
        </div>

        {/* Tools marquee */}
        <div className="mt-14 md:mt-20 flex items-center gap-6">
          <span className="text-[13px] text-ink-dim whitespace-nowrap flex-none">{i18n.ui.tools_label}</span>
          <div className="marquee overflow-hidden flex-1">
            <div className="marquee-track">
              {[0, 1].map(k => (
                <ul key={k} aria-hidden={k === 1 ? true : undefined} className="flex items-center gap-10 pr-10">
                  {TOOLS.map(t => (
                    <li key={t} className="flex items-center gap-10 font-bricolage font-semibold text-[17px] md:text-[19px] text-ink/80 whitespace-nowrap">
                      {t}<span className="w-1.5 h-1.5 rounded-full bg-[#6ee7a8]" aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>

        {/* Proof */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 rounded-[22px] bg-card border border-[var(--glass-border)]">
          {i18n.proof_items.map((item, i) => (
            <div key={i} className={`border-[var(--line)] ${i % 2 === 1 ? 'border-l' : ''} ${i === 2 ? 'md:border-l' : ''} ${i >= 2 ? 'border-t md:border-t-0' : ''}`}>
              <ProofItem num={item.num} unit={item.unit} label={item.label} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
