import { Fragment } from 'react'
import { useLang } from '../../context/LangContext'
import { useModal } from '../../context/ModalContext'
import { useInView } from '../../hooks/useInView'
import MagneticBtn from '../ui/MagneticBtn'
import { HandCircle, SpinBadge, Sparkle, SquiggleArrow } from '../ui/Doodles'

/** Closing call to action: big headline, the last word circled by hand, a turning badge. */
export default function CTA() {
  const { i18n } = useLang()
  const { openModal } = useModal()
  const ref = useInView<HTMLDivElement>(0.35)
  const words = i18n.h2_cta.replace(/<br\/>/g, ' ').split(/\s+/).filter(Boolean)
  const last = words.length - 1

  return (
    <section className="section-pad pb-20 md:pb-32">
      <div className="wrap">
        <div ref={ref} className="relative rounded-[28px] md:rounded-[36px] bg-card border border-[var(--glass-border)] overflow-hidden
          p-8 sm:p-12 md:p-16 grid md:grid-cols-[1.4fr_1fr] gap-10 items-center">
          <div aria-hidden="true" className="sq-grid absolute inset-0 pointer-events-none opacity-70" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 border border-[var(--glass-border)] bg-bg text-[12.5px] text-ink">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1f9d61] animate-pulse" aria-hidden="true" />
              {i18n.urgency}
            </div>
            <h2 className="font-bricolage font-bold text-[clamp(34px,5.4vw,68px)] leading-[1.02] tracking-[-0.045em] text-ink">
              {words.map((w, i) => (
                <Fragment key={i}>{i > 0 && ' '}
                  <span className={`bw${i === last ? ' relative px-[0.12em]' : ''}`} style={{ ['--i' as string]: i }}>
                    {w}
                    {i === last && <HandCircle className="absolute -inset-x-[0.15em] -inset-y-[0.12em] w-[calc(100%+0.3em)] h-[calc(100%+0.24em)]" delay={0.7} />}
                  </span>
                </Fragment>
              ))}
            </h2>
            <p className="bw text-ink-dim text-[15px] md:text-[16px] leading-[1.7] max-w-[460px] mt-6" style={{ ['--i' as string]: words.length }}>
              {i18n.cta_p}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5">
              {[i18n.ui.cta_trust_1, i18n.ui.cta_trust_2, i18n.ui.cta_trust_3].map(s => (
                <span key={s} className="flex items-center gap-1.5 text-[13px] text-ink-dim">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2 6L5 9L10 3" style={{ stroke: 'rgb(var(--c-accent))' }} strokeWidth="1.8" strokeLinecap="round"/>
                  </svg>
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="relative flex flex-col items-start md:items-center gap-6">
            <SquiggleArrow className="hidden md:block w-28 h-10 text-ink rotate-[18deg] -ml-24" delay={1.1} />
            <MagneticBtn onClick={() => openModal('quote')} className="w-full sm:w-auto justify-between text-[15px]">
              {i18n.cta_btn}
            </MagneticBtn>
            <div className="pop hidden md:block" style={{ ['--d' as string]: '0.9s' }}>
              <SpinBadge text={i18n.ui.hero_badge} />
            </div>
            <Sparkle className="absolute right-2 top-0 w-8 h-8 text-ink hidden md:block" delay={1.3} />
          </div>
        </div>
      </div>
    </section>
  )
}
