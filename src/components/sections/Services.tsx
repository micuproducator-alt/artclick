import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useLang } from '../../context/LangContext'
import { useModal } from '../../context/ModalContext'
import { useInView } from '../../hooks/useInView'
import { servicePath, type ServiceId } from '../../i18n/services'
import ScrubText from '../ui/ScrubText'
import Tag from '../ui/Tag'
import { Sparkle } from '../ui/Doodles'

const sv = { width: 30, height: 30, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
const ICONS = [
  <svg {...sv}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>,
  <svg {...sv}><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"/></svg>,
  <svg {...sv}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>,
  <svg {...sv}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  <svg {...sv}><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><circle cx="6" cy="6" r="1" fill="currentColor" stroke="none"/><circle cx="6" cy="18" r="1" fill="currentColor" stroke="none"/></svg>,
  <svg {...sv}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>,
]
// soft card colours; all card text is ink, so every pair stays well above 7.5:1
const TINTS = ['#dff6ea', '#ece7fb', '#fde9d9', '#ddeef9', '#f8f0cf', '#fbe3e8']
const PAGES: (ServiceId | null)[] = ['website', 'store', null, null, null, 'seo']

/** Service cards laid out on a gentle arc: the active card sits flat in the middle, the others tilt away. */
export default function Services() {
  const { i18n, lang } = useLang()
  const { openModal } = useModal()
  const items = i18n.svc_bento
  const n = items.length
  const [active, setActive] = useState(0)
  const drag = useRef<{ x: number; moved: boolean } | null>(null)
  const headRef = useInView<HTMLDivElement>(0.3)

  const go = (i: number) => setActive(((i % n) + n) % n)
  const offset = (i: number) => {
    let o = i - active
    if (o > n / 2) o -= n
    if (o < -n / 2) o += n
    return o
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1) }
  }
  const down = (e: PointerEvent) => { drag.current = { x: e.clientX, moved: false } }
  const up = (e: PointerEvent) => {
    const d = drag.current
    drag.current = null
    if (!d) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 45) go(active + (dx < 0 ? 1 : -1))
  }

  return (
    <section className="section-pad overflow-hidden">
      <div className="wrap">
        <div ref={headRef} className="text-center max-w-[720px] mx-auto mb-8 md:mb-10 relative">
          <Tag>{i18n.tag_services}</Tag>
          <Sparkle className="absolute right-0 md:right-6 -top-1 w-8 h-8 text-ink" delay={0.2} />
          <ScrubText text={i18n.svc_bento_h2} className="font-bricolage font-bold text-[clamp(26px,4vw,46px)] leading-[1.08] tracking-[-0.035em]" />
          <p className="text-ink-dim mt-4 text-[15px] md:text-[16px] leading-[1.7]">{i18n.svc_bento_p}</p>
        </div>
      </div>

      <div
        role="region" aria-roledescription="carousel" aria-label={i18n.tag_services} tabIndex={0} onKeyDown={onKey}
        onPointerDown={down} onPointerUp={up} onPointerLeave={() => { drag.current = null }}
        className="relative h-[470px] md:h-[500px] select-none touch-pan-y outline-offset-8"
        style={{ perspective: '1600px' }}>
        {items.map((it, i) => {
          const o = offset(i)
          const a = Math.abs(o)
          const hidden = a > 2.5
          const page = PAGES[i]
          return (
            <article key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${n}: ${it.h}`}
              aria-hidden={hidden || undefined}
              onClick={() => o !== 0 && go(i)}
              className={`absolute left-1/2 top-2 w-[78vw] max-w-[330px] xs:w-[330px] rounded-[26px] p-3 bg-card border border-[var(--glass-border)]
                ${o === 0 ? 'shadow-[0_40px_80px_-40px_rgb(var(--c-shadow)/0.55)]' : 'cursor-pointer'}`}
              style={{
                transform: `translateX(calc(-50% + ${o * 86}%)) translateY(${a * a * 16 + a * 10}px) rotate(${o * 6}deg) scale(${1 - a * 0.05})`,
                zIndex: 10 - a,
                opacity: hidden ? 0 : 1,
                visibility: hidden ? 'hidden' : 'visible',
                transition: 'transform .7s cubic-bezier(.16,1,.3,1), opacity .5s ease, visibility .5s',
              }}>
              <div className="flex items-start justify-between gap-3 px-2 pt-2">
                <h3 className="font-bricolage font-bold text-[19px] leading-[1.2] text-ink">{it.h}</h3>
                {page ? (
                  <a href={servicePath(lang, page)} tabIndex={o === 0 ? 0 : -1} aria-label={it.h}
                    className="w-10 h-10 flex-none rounded-xl bg-ink text-bg inline-flex items-center justify-center transition-transform duration-300 hover:rotate-45">
                    <svg width="13" height="13" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 9.5l7-7M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
                  </a>
                ) : (
                  <button type="button" tabIndex={o === 0 ? 0 : -1} onClick={() => openModal('quote')} aria-label={`${i18n.ui.svc_card_cta}: ${it.h}`}
                    className="w-10 h-10 flex-none rounded-xl bg-ink text-bg inline-flex items-center justify-center transition-transform duration-300 hover:rotate-45">
                    <svg width="13" height="13" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 9.5l7-7M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
                  </button>
                )}
              </div>
              <p className="px-2 mt-2 text-[13.5px] leading-[1.6] text-ink min-h-[88px]">{it.p}</p>
              <div className="mt-3 h-[190px] md:h-[210px] rounded-[20px] relative overflow-hidden flex items-center justify-center text-ink" style={{ background: TINTS[i % TINTS.length] }}>
                <span aria-hidden="true" className="absolute inset-0 opacity-60"
                  style={{ backgroundImage: 'radial-gradient(rgb(23 32 29 / 0.10) 1px, transparent 1px)', backgroundSize: '14px 14px' }} />
                <span className="relative w-20 h-20 rounded-[22px] bg-card flex items-center justify-center shadow-[0_18px_30px_-18px_rgb(var(--c-shadow)/0.6)]"
                  style={{ transform: o === 0 ? 'rotate(-6deg) scale(1.05)' : 'none', transition: 'transform .7s cubic-bezier(.34,1.56,.64,1)' }}>
                  {ICONS[i]}
                </span>
                <span className="absolute left-3 bottom-3 px-3 py-1 rounded-full bg-card text-[12.5px] font-semibold text-ink">{it.price}</span>
              </div>
            </article>
          )
        })}
      </div>

      {/* controls */}
      <div className="wrap flex items-center justify-center gap-4 mt-2">
        <button type="button" onClick={() => go(active - 1)} aria-label={i18n.ui.arc_prev}
          className="w-11 h-11 rounded-full border border-ink/20 text-ink flex items-center justify-center hover:bg-ink hover:text-bg transition-colors">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <div className="flex items-center gap-1.5">
          {items.map((it, i) => (
            <button key={i} type="button" onClick={() => go(i)} aria-label={`${i18n.ui.arc_goto} ${i + 1}: ${it.h}`} aria-current={i === active || undefined}
              className="h-11 flex items-center">
              <span className={`block h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-8 bg-ink' : 'w-3 bg-ink/25'}`} />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => go(active + 1)} aria-label={i18n.ui.arc_next}
          className="w-11 h-11 rounded-full bg-ink text-bg flex items-center justify-center hover:bg-black transition-colors">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>

      <div className="wrap mt-6 flex items-center justify-center flex-wrap gap-x-3 gap-y-1 text-[13.5px]">
        <span className="text-ink-dim">{i18n.ui.svc_not_sure}</span>
        <button onClick={() => openModal('quote')} className="text-ink font-semibold underline decoration-[#6ee7a8] decoration-2 underline-offset-4 hover:decoration-ink">
          {i18n.ui.svc_tell_us}
        </button>
      </div>
    </section>
  )
}
