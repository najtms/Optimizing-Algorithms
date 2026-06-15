import katex from 'katex'
import 'katex/dist/katex.min.css'

interface Props {
  text: string
  display?: boolean
  className?: string
}

function toHtml(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex, { throwOnError: false, displayMode })
  } catch {
    return `<span class="text-red-500 font-mono text-xs">[LaTeX error: ${latex}]</span>`
  }
}

/**
 * Renders a string containing inline $...$ LaTeX mixed with plain text,
 * or a pure LaTeX expression when display=true.
 */
export default function KaTeXRenderer({ text, display = false, className }: Props) {
  if (!text) return null

  if (display) {
    // Strip outer $ if present, render as display block
    const latex = text.replace(/^\$\$?/, '').replace(/\$\$?$/, '')
    return <span className={className} dangerouslySetInnerHTML={{ __html: toHtml(latex, true) }} />
  }

  // Detect fully-wrapped inline $...$
  const pureMatch = text.match(/^\$([^$]+)\$$/)
  if (pureMatch) {
    return <span className={className} dangerouslySetInnerHTML={{ __html: toHtml(pureMatch[1], false) }} />
  }

  // Mixed text: split on $...$ segments (no newlines inside math)
  const parts = text.split(/(\$[^$\n]+\$)/)
  return (
    <span className={className}>
      {parts.map((part, i) => {
        const m = part.match(/^\$([^$]+)\$$/)
        if (m) {
          return <span key={i} dangerouslySetInnerHTML={{ __html: toHtml(m[1], false) }} />
        }
        return <span key={i}>{part}</span>
      })}
    </span>
  )
}
