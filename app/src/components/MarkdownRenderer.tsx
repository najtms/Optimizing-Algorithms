import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface Props {
  children: string
  className?: string
}

export default function MarkdownRenderer({ children, className }: Props) {
  return (
    <div
      className={[
        'prose prose-sm max-w-none',
        'prose-headings:font-semibold prose-headings:text-gray-900',
        'prose-code:rounded prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:text-sm prose-code:font-mono prose-code:text-gray-800',
        'prose-pre:bg-gray-900 prose-pre:text-gray-100',
        'prose-strong:text-gray-900',
        'dark:prose-invert dark:prose-code:bg-gray-800 dark:prose-code:text-gray-200',
        className ?? '',
      ].join(' ')}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
    </div>
  )
}
