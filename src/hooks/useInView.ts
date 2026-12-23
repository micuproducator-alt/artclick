import { useEffect, useRef } from 'react'

/** Adds the class "is-in" once the element scrolls into view (used by .bw, .draw, .tile, .pop). */
export function useInView<T extends HTMLElement>(threshold = 0.25, delay = 0) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const show = () => (delay ? setTimeout(() => el.classList.add('is-in'), delay) : el.classList.add('is-in'))
    if (!('IntersectionObserver' in window)) { show(); return }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { show(); obs.disconnect() }
    }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold, delay])
  return ref
}
