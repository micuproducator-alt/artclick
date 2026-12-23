import type { ReactNode, ButtonHTMLAttributes } from 'react'

interface MagneticBtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'ghost'
}

export function ArrowSquare() {
  return (
    <span className="pill-arrow" aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 9.5l7-7M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </span>
  )
}

// Primary call to action: ink pill with a mint arrow square. Ghost: outlined pill.
// On dark sections the CSS variables flip, so the primary becomes a white pill with dark text.
export default function MagneticBtn({ children, variant = 'primary', className = '', ...props }: MagneticBtnProps) {
  const label = typeof children === 'string' ? children.replace(/\s*→\s*$/, '') : children
  const base = `inline-flex items-center gap-3 rounded-full text-[14.5px] font-semibold whitespace-nowrap
    transition-[background,border-color,color,transform,box-shadow] duration-200 active:scale-[0.98]`
  const primary = `bg-ink text-bg pl-6 pr-1.5 py-1.5 min-h-[48px] hover:shadow-[0_14px_30px_-14px_rgb(var(--c-shadow)/0.6)]`
  const ghost = `px-6 py-3 min-h-[48px] border border-ink/25 text-ink hover:border-ink hover:bg-ink/[0.04]`
  return (
    <button className={`${base} ${variant === 'ghost' ? ghost : primary} ${className}`} {...props}>
      <span>{label}</span>
      {variant === 'primary' && <ArrowSquare />}
    </button>
  )
}
