import { Fragment } from 'react'

interface ProseTextProps {
  text: string
  className?: string
}

/**
 * Splits a Vietnamese narrative paragraph so quoted dialogue (“...” or "...")
 * renders with subtle warm-gold speech styling just like truyennhapvai.com.
 */
export function ProseText({ text, className = '' }: ProseTextProps) {
  const parts = text.split(/(“[^”]+”|"[^"]+"|\*[^*]+\*)/g)

  return (
    <p className={`font-prose m-0 leading-[1.86] text-[#ebe7df] ${className}`}>
      {parts.map((part, idx) => {
        if (!part) return null
        if ((part.startsWith('“') && part.endsWith('”')) || (part.startsWith('"') && part.endsWith('"'))) {
          return (
            <span key={idx} className="speech font-medium">
              {part}
            </span>
          )
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <em key={idx} className="text-[#d8d2e6]">
              {part.slice(1, -1)}
            </em>
          )
        }
        return <Fragment key={idx}>{part}</Fragment>
      })}
    </p>
  )
}
