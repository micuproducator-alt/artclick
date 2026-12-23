import { Fragment } from 'react'
import { useInView } from '../../hooks/useInView'

interface RevealTextProps {
  text: string
  className?: string
  delay?: number
  as?: 'h1' | 'h2' | 'h3' | 'p'
}

/** Words come into focus one after another (blurred and pale, then sharp) when the heading scrolls in. */
export default function RevealText({ text, className = '', delay = 0, as: Tag = 'h2' }: RevealTextProps) {
  const ref = useInView<HTMLElement>(0.2)
  const words = text.replace(/<br\/>/g, ' ').split(/\s+/).filter(Boolean)
  return (
    // @ts-ignore dynamic tag
    <Tag ref={ref} className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>{i > 0 && ' '}<span className="bw" style={{ ['--i' as string]: i, ['--d' as string]: `${delay}ms` }}>{word}</span></Fragment>
      ))}
    </Tag>
  )
}
