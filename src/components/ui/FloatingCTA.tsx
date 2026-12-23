import { useState, useEffect } from 'react'
import { useLang } from '../../context/LangContext'
import { useModal } from '../../context/ModalContext'
import { ArrowSquare } from './MagneticBtn'

export default function FloatingCTA() {
  const { i18n } = useLang()
  const { openModal } = useModal()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`fixed bottom-4 right-3 xs:bottom-5 xs:right-4 md:bottom-6 md:right-6 z-[150] transition-all duration-300
      ${visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
      <button
        onClick={() => openModal('quote')}
        className="flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 md:pl-5 min-h-[46px]
          bg-ink text-bg rounded-full font-semibold text-[13px] md:text-[14px]
          shadow-[0_14px_34px_-10px_rgb(var(--c-shadow)/0.45)] hover:bg-black
          hover:-translate-y-0.5 transition-all duration-200"
      >
                <span className="hidden sm:inline">{i18n.cta_btn.replace(/\s*→\s*$/, "")}</span>
        <span className="sm:hidden">{i18n.ui.float_contact}</span>
        <ArrowSquare />
      </button>
    </div>
  )
}
