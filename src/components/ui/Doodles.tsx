// Hand-drawn strokes. Every path uses pathLength="1" so the .draw CSS can draw it in.
type P = { className?: string; delay?: number; color?: string }
const st = (delay = 0) => ({ ['--d' as string]: `${delay}s` })

export function SquiggleArrow({ className = '', delay = 0, color = 'currentColor' }: P) {
  return (
    <svg className={`draw ${className}`} style={st(delay)} viewBox="0 0 120 40" fill="none" aria-hidden="true">
      <path pathLength={1} d="M4 30c10-14 20-14 22-4s-8 10-6 0 16-20 30-12 18 14 34 6 22-12 28-12" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path pathLength={1} d="M108 8l10 1-6 8" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function WavyUnderline({ className = '', delay = 0, color = '#6ee7a8' }: P) {
  return (
    <svg className={`draw ${className}`} style={st(delay)} viewBox="0 0 300 18" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path pathLength={1} d="M3 12C40 4 70 4 100 10s60 6 96-2 70-6 101 2" stroke={color} strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

export function HandCircle({ className = '', delay = 0, color = '#6ee7a8' }: P) {
  return (
    <svg className={`draw ${className}`} style={st(delay)} viewBox="0 0 220 90" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path pathLength={1} d="M150 10C95 0 22 10 8 40c-12 26 40 44 104 42s100-18 100-42S170 4 118 8" stroke={color} strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

export function LoopArrow({ className = '', delay = 0, color = 'currentColor' }: P) {
  return (
    <svg className={`draw ${className}`} style={st(delay)} viewBox="0 0 80 70" fill="none" aria-hidden="true">
      <path pathLength={1} d="M6 8c20 0 34 10 30 24s-18 10-12-2 30-10 36 6 0 22-4 26" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      <path pathLength={1} d="M48 56l8 8 8-9" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Sparkle({ className = '', delay = 0, color = 'currentColor' }: P) {
  return (
    <svg className={`draw ${className}`} style={st(delay)} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path pathLength={1} d="M20 3v12M20 25v12M3 20h12M25 20h12" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

/** Circular text that turns slowly, with an arrow in the middle. */
export function SpinBadge({ text, className = '' }: { text: string; className?: string }) {
  const t = text.repeat(Math.max(1, Math.round(64 / text.length)))
  return (
    <div className={`relative w-[104px] h-[104px] rounded-full bg-card border border-[var(--glass-border)] shadow-[0_18px_40px_-20px_rgb(var(--c-shadow)/0.5)] ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 w-full h-full">
        <defs><path id="badge-circle" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" /></defs>
        <text fontSize="8.4" fontFamily="JetBrains Mono, monospace" letterSpacing="1.3" fill="rgb(var(--c-ink))">
          <textPath href="#badge-circle">{t}</textPath>
        </text>
      </svg>
      <span className="absolute inset-[30px] rounded-full bg-[#6ee7a8] text-[#0f1f19] flex items-center justify-center">
        <svg width="16" height="16" viewBox="0 0 12 12" fill="none"><path d="M2.5 9.5l7-7M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
    </div>
  )
}
