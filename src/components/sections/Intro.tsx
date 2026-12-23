import { useLang } from '../../context/LangContext'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import ScrubText from '../ui/ScrubText'
import { LoopArrow } from '../ui/Doodles'
import { useInView } from '../../hooks/useInView'

const s = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
const PROMISE_ICONS = [
  <svg {...s}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
  <svg {...s}><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M17 6l3 3M15 8l2 2" /></svg>,
  <svg {...s}><path d="M3 12V4h8l10 10-8 8L3 12z" /><circle cx="7.5" cy="8.5" r="1.3" /></svg>,
  <svg {...s}><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z" /></svg>,
]
const PAIN_ICONS = [
  <svg {...s}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>,
  <svg {...s}><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M11 18h2" /></svg>,
  <svg {...s}><path d="M6 2h12M6 22h12M7 2c0 6 10 6 10 10S7 16 7 22M17 2c0 6-10 6-10 10" /></svg>,
]

/** Promises strip + "what do customers find?" section, adapted from the Pe Bune home page. */
export default function Intro() {
  const { i18n } = useLang()
  const pr = i18n.problem
  const ref = useScrollReveal<HTMLUListElement>()
  const doodle = useInView<HTMLDivElement>(0.6)

  return (
    <>
      <section aria-label={i18n.promises.join(' · ')} className="relative z-10 border-b border-[var(--line)] bg-card">
        <ul className="wrap grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4 py-6 md:py-7">
          {i18n.promises.map((p, i) => (
            <li key={p} className="flex items-center gap-3 text-[14.5px] font-semibold text-ink">
              <span className="w-10 h-10 rounded-xl bg-mint/10 text-mint flex items-center justify-center flex-shrink-0">{PROMISE_ICONS[i]}</span>
              {p}
            </li>
          ))}
        </ul>
      </section>

      <section className="section-pad">
        <div className="wrap grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-10 md:gap-16 items-start">
          <div>
            <ScrubText text={pr.h2}
              className="font-bricolage font-bold text-[clamp(28px,4vw,48px)] leading-[1.06] tracking-[-0.035em]" />
            <p className="text-ink-dim mt-5 text-[15px] md:text-[17px] leading-[1.7] max-w-[480px]">{pr.p}</p>
            <div ref={doodle} className="hidden md:block mt-6 ml-[55%]"><LoopArrow className="w-20 h-[72px] text-ink -rotate-12" /></div>
          </div>
          <ul ref={ref} className="reveal flex flex-col gap-4">
            {pr.items.map((it, i) => (
              <li key={it.h} className="glass-card rounded-2xl p-5 md:p-6 flex gap-4">
                <span className="w-11 h-11 rounded-xl bg-[#6ee7a8] text-[#0f1f19] flex items-center justify-center flex-shrink-0">{PAIN_ICONS[i]}</span>
                <div>
                  <h3 className="font-bricolage font-semibold text-[18px] text-ink leading-[1.25]">{it.h}</h3>
                  <p className="text-[14px] text-ink-dim leading-[1.65] mt-1">{it.p}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
