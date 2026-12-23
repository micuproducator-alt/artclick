import { useEffect, useRef, useState } from 'react'
import { useLang } from '../../context/LangContext'
import { useModal } from '../../context/ModalContext'

const pick = () => window.matchMedia('(max-width: 767px), (prefers-reduced-data: reduce)').matches ? '/video/showreel-480.mp4' : '/video/showreel-720.mp4'

// Showreel tile in the hero collage. The poster is the first paint; the video starts after load,
// plays muted in a loop, pauses off screen, has a pause button and respects "reduce motion".
export default function HeroShowreel() {
  const { i18n } = useLang()
  const { openModal } = useModal()
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [userPaused, setUserPaused] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setUserPaused(true); return }
    let started = false
    const start = () => { if (started) return; started = true; v.src = pick(); v.play().catch(() => setPlaying(false)) }
    if (document.readyState === 'complete') setTimeout(start, 300)
    else window.addEventListener('load', () => setTimeout(start, 300), { once: true })
    const obs = new IntersectionObserver(([e]) => {
      if (!started || v.dataset.userPaused === '1') return
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause()
    }, { threshold: 0.15 })
    obs.observe(v)
    return () => obs.disconnect()
  }, [])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (!v.src) v.src = pick()
    if (v.paused) { v.dataset.userPaused = '0'; setUserPaused(false); v.play().catch(() => {}) }
    else { v.dataset.userPaused = '1'; setUserPaused(true); v.pause() }
  }

  return (
    <div className="relative w-full h-full">
      <button type="button" onClick={() => openModal('projects')} className="group tile-media absolute inset-0 block w-full h-full text-left">
        <span className="sr-only">{i18n.cta_projects}</span>
        <video ref={ref} className="absolute inset-0 w-full h-full object-cover" poster="/video/showreel-poster.webp"
          muted loop playsInline preload="none" aria-label={i18n.ui.reel_alt}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-2 pl-3 pr-1 py-1 rounded-full bg-card/95 text-[12.5px] font-semibold text-ink
          shadow-[0_8px_24px_-12px_rgb(var(--c-shadow)/0.6)]">
          <span className={`w-1.5 h-1.5 rounded-full bg-[#1f9d61] ${playing ? 'animate-pulse' : ''}`} aria-hidden="true" />
          {i18n.ui.reel_caption}
          <span className="w-6 h-6 rounded-full bg-ink text-bg inline-flex items-center justify-center transition-transform duration-300 group-hover:rotate-45" aria-hidden="true">
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2.5 9.5l7-7M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
          </span>
        </span>
      </button>
      <button type="button" onClick={toggle} aria-label={playing ? i18n.ui.reel_pause : i18n.ui.reel_play}
        className="absolute right-3 top-3 w-10 h-10 rounded-full bg-card/95 flex items-center justify-center text-ink hover:bg-ink hover:text-bg transition-colors">
        {playing && !userPaused ? (
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="2.6" height="9" rx="0.6" fill="currentColor" /><rect x="7.4" y="1.5" width="2.6" height="9" rx="0.6" fill="currentColor" /></svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.8v8.4c0 .5.5.8.9.5l6.4-4.2a.6.6 0 000-1L3.9 1.3c-.4-.3-.9 0-.9.5z" fill="currentColor" /></svg>
        )}
      </button>
    </div>
  )
}
