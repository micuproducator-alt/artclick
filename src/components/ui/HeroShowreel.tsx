import { useEffect, useRef, useState } from 'react'
import { useLang } from '../../context/LangContext'
import { useModal } from '../../context/ModalContext'

// Showreel in the hero. The poster is the first paint (good LCP); the video starts once the page
// has loaded, plays muted in a loop, pauses when off screen and respects "reduce motion".
export default function HeroShowreel() {
  const { i18n } = useLang()
  const { openModal } = useModal()
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [userPaused, setUserPaused] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setUserPaused(true); return }

    const small = window.matchMedia('(max-width: 767px), (prefers-reduced-data: reduce)').matches
    const src = small ? '/video/showreel-480.mp4' : '/video/showreel-720.mp4'
    let started = false
    const start = () => {
      if (started) return
      started = true
      v.src = src
      v.play().catch(() => setPlaying(false))
    }
    if (document.readyState === 'complete') setTimeout(start, 300)
    else window.addEventListener('load', () => setTimeout(start, 300), { once: true })

    // pause while scrolled away, resume when back (unless the visitor paused it)
    const obs = new IntersectionObserver(([e]) => {
      if (!started || v.dataset.userPaused === '1') return
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.15 })
    obs.observe(v)
    return () => obs.disconnect()
  }, [])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (!v.src) {
      v.src = window.matchMedia('(max-width: 767px), (prefers-reduced-data: reduce)').matches ? '/video/showreel-480.mp4' : '/video/showreel-720.mp4'
    }
    if (v.paused) {
      v.dataset.userPaused = '0'; setUserPaused(false)
      v.play().catch(() => {})
    } else {
      v.dataset.userPaused = '1'; setUserPaused(true)
      v.pause()
    }
  }

  return (
    <figure className="relative m-0">
      {/* glow behind the frame */}
      <div aria-hidden="true" className="absolute -inset-6 rounded-[32px] bg-[radial-gradient(ellipse_at_center,rgb(var(--c-accent)/0.16),transparent_70%)] blur-2xl" />

      <div className="relative rounded-[18px] overflow-hidden border border-white/10 bg-bg-2
        shadow-[0_40px_100px_-30px_rgb(var(--c-shadow)/0.35)]">
        {/* window bar */}
        <div className="flex items-center gap-2 px-4 h-9 border-b border-white/[0.07] bg-white/[0.02]">
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="ml-3 font-mono text-[10.5px] text-ink-dim truncate">{i18n.ui.reel_label}</span>
          <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10px] text-mint">
            <span className={`w-1.5 h-1.5 rounded-full bg-signal ${playing ? 'animate-pulse' : 'opacity-50'}`} />
            {playing ? i18n.ui.reel_live : i18n.ui.reel_paused}
          </span>
        </div>

        <button type="button" onClick={() => openModal('projects')}
          className="group relative block w-full aspect-video text-left">
          <span className="sr-only">{i18n.cta_projects}</span>
          <video
            ref={ref}
            className="absolute inset-0 w-full h-full object-cover"
            poster="/video/showreel-poster.webp"
            muted
            loop
            playsInline
            preload="none"
            aria-label={i18n.ui.reel_alt}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <span className="absolute left-4 bottom-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full
            bg-bg/80 backdrop-blur text-[12px] font-medium text-ink border border-white/10
            opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            {i18n.cta_projects}
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
          </span>
        </button>

        {/* pause / play: required for motion that lasts longer than 5 seconds */}
        <button type="button" onClick={toggle}
          aria-label={playing ? i18n.ui.reel_pause : i18n.ui.reel_play}
          className="absolute right-3 bottom-3 w-10 h-10 rounded-full bg-bg/80 backdrop-blur border border-white/15
            flex items-center justify-center text-ink hover:text-on-signal hover:bg-signal hover:border-signal transition-colors">
          {playing && !userPaused ? (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="2.6" height="9" rx="0.6" fill="currentColor" /><rect x="7.4" y="1.5" width="2.6" height="9" rx="0.6" fill="currentColor" /></svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.8v8.4c0 .5.5.8.9.5l6.4-4.2a.6.6 0 000-1L3.9 1.3c-.4-.3-.9 0-.9.5z" fill="currentColor" /></svg>
          )}
        </button>
      </div>

      <figcaption className="mt-4 flex items-center justify-between gap-3 text-[12.5px] text-ink-dim">
        <span>{i18n.ui.reel_caption}</span>
        <span className="font-mono text-[11px] text-ink-faint">Webflow · React · CMS</span>
      </figcaption>
    </figure>
  )
}
