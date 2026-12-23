import { useLang } from '../../context/LangContext'
import { useModal } from '../../context/ModalContext'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { useTilt } from '../../hooks/useTilt'
import RevealText from '../ui/RevealText'
import Tag from '../ui/Tag'
import MagneticBtn from '../ui/MagneticBtn'
import type { PkgPlan } from '../../types'

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="flex-shrink-0 mt-[3px]">
    <path d="M2 6L5 9L10 3" style={{ stroke: 'rgb(var(--c-accent))' }} strokeWidth="1.7" strokeLinecap="round" />
  </svg>
)
const Dash = () => (
  <span aria-hidden="true" className="flex-shrink-0 w-[14px] text-center text-ink-dim leading-[1.55]">–</span>
)

function PlanCard({ plan }: { plan: PkgPlan }) {
  const { i18n, lang } = useLang()
  const { openQuote } = useModal()
  const tilt = useTilt<HTMLElement>()
  const t = i18n.pkg
  const featured = !!plan.featured

  return (
    <article
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      aria-labelledby={`plan-${plan.key}`}
      className={`pkg-card relative flex flex-col rounded-[22px] p-6 xs:p-7 md:p-8
        transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform
        ${featured
          ? 'pkg-featured on-dark bg-bg border border-mint/50 bg-[linear-gradient(180deg,rgb(var(--c-accent)/0.10),rgb(var(--c-accent)/0.02)_45%,rgb(var(--c-overlay)/0.03))] shadow-[0_30px_80px_-30px_rgb(var(--c-accent)/0.35)]'
          : 'border border-[var(--glass-border)] bg-[var(--glass)] hover:border-mint/35'}`}
    >
      {/* spotlight that follows the cursor */}
      <div className="wcard-spotlight pointer-events-none absolute inset-0 rounded-[22px] opacity-0 transition-opacity duration-300" aria-hidden="true" />

      {featured && (
        <span className="absolute -top-3 left-6 md:left-8 px-3 py-1 rounded-full bg-signal text-on-signal text-[11.5px] font-bold tracking-[0.02em]">
          {t.popular}
        </span>
      )}

      <h3 id={`plan-${plan.key}`} className="font-bricolage font-bold text-[24px] md:text-[26px] text-ink tracking-[-0.02em]">
        {plan.name}
      </h3>
      <p className="text-[13.5px] text-mint mt-1">{plan.tagline}</p>

      <p className="text-[13.5px] text-ink-dim leading-[1.6] mt-4">
        <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-dim mb-1">{t.fit_label}</span>
        {plan.fit}
      </p>

      <div className="mt-6 flex items-baseline gap-1.5 flex-wrap">
        {plan.from && <span className="text-[14px] text-ink-dim">{t.from_label}</span>}
        {lang === 'en' && <span className="font-bricolage font-bold text-[26px] text-ink">€</span>}
        <span className="font-bricolage font-bold text-[44px] md:text-[48px] leading-none tracking-[-0.03em] text-ink">{plan.price}</span>
        {lang === 'ro' && <span className="font-bricolage font-bold text-[26px] text-ink">€</span>}
      </div>
      <p className="text-[12.5px] text-ink-dim mt-1.5">{plan.note}</p>

      <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-white/[0.08] py-4 text-[13px]">
        <div>
          <dt className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-dim">{t.delivery_label}</dt>
          <dd className="text-ink mt-1 font-medium">{plan.delivery}</dd>
        </div>
        <div>
          <dt className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-dim">{t.maint_label}</dt>
          <dd className="text-ink mt-1 font-medium leading-snug">{plan.maintenance}</dd>
        </div>
      </dl>

      <p className="text-[13.5px] text-ink-dim leading-[1.6] mt-5">{plan.desc}</p>

      <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-dim mt-6 mb-3">{t.includes_label}</h4>
      {plan.plus && <p className="text-[13.5px] text-ink font-semibold mb-2.5">{plan.plus}</p>}
      <ul className="flex flex-col gap-2.5 mb-8">
        {plan.items.map((it) => (
          <li key={it} className="flex gap-2.5 text-[13.5px] text-ink-dim leading-[1.55]">
            <Check />
            <span>{it}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <MagneticBtn
          variant={featured ? 'primary' : 'ghost'}
          onClick={() => openQuote(plan.name)}
          className="w-full justify-center"
        >
          {plan.cta}
        </MagneticBtn>
      </div>
    </article>
  )
}

export default function Packages() {
  const { i18n, lang } = useLang()
  const { openQuote } = useModal()
  const t = i18n.pkg
  const cardsRef = useScrollReveal<HTMLDivElement>()
  const detailsRef = useScrollReveal<HTMLDivElement>()
  const plusRef = useScrollReveal<HTMLDivElement>()

  return (
    <section id="pricing" className="section-pad scroll-mt-24">
      <div className="wrap">
        <div className="mb-10 md:mb-14 max-w-[720px]">
          <Tag>{t.tag}</Tag>
          <RevealText
            text={t.h2}
            as="h2"
            className="font-bricolage font-bold text-[clamp(24px,4vw,44px)] leading-[1.1] tracking-[-0.03em]"
          />
          <p className="text-ink-dim mt-4 text-[14px] md:text-[16px] leading-[1.7]">{t.p}</p>
        </div>

        <div ref={cardsRef} className="reveal pkg-grid grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5 lg:gap-6 items-stretch">
          {t.plans.map((plan) => (
            <PlanCard key={plan.key} plan={plan} />
          ))}
        </div>

        <p className="text-[13px] text-ink-dim mt-6 flex items-start gap-2">
          <Check />
          <span>{t.upgrade_note}</span>
        </p>

        {/* What is and isn't included */}
        <div ref={detailsRef} className="reveal mt-14 md:mt-20 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
          {t.details.map((d) => (
            <section key={d.h} className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-6 md:p-7">
              <h3 className="font-bricolage font-semibold text-[18px] text-ink mb-4">{d.h}</h3>
              <ul className="flex flex-col gap-2.5">
                {d.items.map((it) => (
                  <li key={it} className="flex gap-2.5 text-[13.5px] text-ink-dim leading-[1.55]">
                    {d.negative ? <Dash /> : <Check />}
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <section className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-6 md:p-7">
            <h3 className="font-bricolage font-semibold text-[18px] text-ink mb-4">{t.after_h}</h3>
            <dl className="flex flex-col gap-4">
              {t.after.map((a) => (
                <div key={a.k}>
                  <dt className="text-[14px] text-ink font-semibold">{a.k}</dt>
                  <dd className="text-[13.5px] text-ink-dim leading-[1.6] mt-0.5">{a.v}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        {/* Monthly growth plan */}
        <div ref={plusRef} id="plus"
          className="on-dark bg-bg reveal relative mt-14 md:mt-20 overflow-hidden rounded-[24px] border border-mint/30 p-7 sm:p-10 md:p-12
            grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-8 md:gap-12">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_0%_0%,rgb(var(--c-accent)/0.10),transparent_60%)]" aria-hidden="true" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_100%_100%,rgb(var(--c-accent)/0.042),transparent_70%)]" aria-hidden="true" />
          <div className="relative z-10">
            <h3 className="font-bricolage font-bold text-[26px] md:text-[32px] tracking-[-0.02em] text-ink">{t.plus_h}</h3>
            <p className="text-[16px] text-mint mt-2">{t.plus_lead}</p>
            <p className="text-[14px] text-ink-dim leading-[1.7] mt-4 max-w-[440px]">{t.plus_p}</p>
            <div className="mt-6 flex items-baseline gap-1.5 flex-wrap">
              <span className="text-[14px] text-ink-dim">{t.from_label}</span>
              {lang === 'en' && <span className="font-bricolage font-bold text-[24px] text-ink">€</span>}
              <span className="font-bricolage font-bold text-[42px] leading-none tracking-[-0.03em] text-ink">{t.plus_price}</span>
              <span className="text-[15px] text-ink-dim">{lang === 'en' ? t.plus_unit.replace('€ ', '') : t.plus_unit}</span>
            </div>
            <p className="text-[12.5px] text-ink-dim mt-1.5">{t.plus_note}</p>
            <MagneticBtn onClick={() => openQuote(t.plus_h)} className="mt-7 w-full xs:w-auto justify-center">
              {t.plus_cta}
            </MagneticBtn>
          </div>
          <ul className="relative z-10 flex flex-col gap-3 self-center">
            {t.plus_items.map((it) => (
              <li key={it} className="flex gap-3 text-[14px] text-ink leading-[1.55]">
                <Check />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
