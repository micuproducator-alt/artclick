import { Fragment, useEffect, useRef } from 'react'

interface Props { text: string; className?: string; as?: 'h2' | 'h3' | 'p' }

/** Heading whose words darken one by one as it scrolls up through the screen. */
export default function ScrubText({ text, className = '', as: Tag = 'h2' }: Props) {
  const ref = useRef<HTMLHeadingElement>(null)
  const words = text.replace(/<br\/>/g, ' ').split(/\s+/).filter(Boolean)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.setProperty('--p', '1'); return }
    let raf = 0
    const update = () => {
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const start = vh * 0.9, end = vh * 0.4
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end)))
      el.style.setProperty('--p', p.toFixed(3))
    }
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    // @ts-ignore dynamic tag
    <Tag ref={ref} className={className} style={{ ['--n' as string]: words.length }}>
      {words.map((w, i) => (
        <Fragment key={i}>{i > 0 && ' '}<span className="scrub-w" style={{ ['--i' as string]: i }}>{w}</span></Fragment>
      ))}
    </Tag>
  )
}
