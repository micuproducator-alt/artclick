import { useLang } from '../../context/LangContext'
import { useModal } from '../../context/ModalContext'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import RevealText from '../ui/RevealText'
import Tag from '../ui/Tag'

export default function FAQ() {
  const { i18n } = useLang()
  const { openModal } = useModal()
  const f = i18n.faq
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <section id="faq" className="section-pad scroll-mt-24">
      <div className="wrap grid grid-cols-1 md:grid-cols-[0.9fr_1.4fr] gap-10 md:gap-14">
        <div className="md:sticky md:top-[150px] self-start">
          <Tag>{f.tag}</Tag>
          <RevealText
            text={f.h2}
            as="h2"
            className="font-bricolage font-bold text-[clamp(24px,3.6vw,40px)] leading-[1.1] tracking-[-0.03em]"
          />
          <p className="text-ink-dim mt-4 text-[14px] md:text-[15px] leading-[1.7] max-w-[360px]">{f.p}</p>
          <button
            onClick={() => openModal('quote')}
            className="mt-5 text-[14px] text-ink font-semibold underline decoration-[#6ee7a8] decoration-2 underline-offset-4 hover:decoration-ink"
          >
            {i18n.cta_btn}
          </button>
        </div>

        <div ref={ref} className="reveal flex flex-col gap-3">
          {f.items.map((it, i) => (
            <details key={i} className="faq-item faq-box group" open={i === 0}>
              <summary className="flex items-start justify-between gap-6 py-4 md:py-5 cursor-pointer select-none">
                <h3 className="font-bricolage font-semibold text-[16px] md:text-[18px] text-ink leading-[1.35] transition-colors">
                  {it.q}
                </h3>
                <span className="faq-icon flex-shrink-0 w-8 h-8 rounded-full bg-ink text-bg flex items-center justify-center mt-[-2px] group-open:bg-[#6ee7a8] group-open:text-[#0f1f19]" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <div className="faq-body">
                <div>
                  <p className="text-[14px] md:text-[15px] text-ink-dim leading-[1.75] pb-5 pr-10 max-w-[620px]">{it.a}</p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
