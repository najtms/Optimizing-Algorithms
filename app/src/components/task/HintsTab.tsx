import { useState } from 'react'
import type { Task } from '../../types/task'

interface Props {
  task: Task
  hintsUsed: number
  onReveal: () => void
}

const HINT_META: Record<number, { label: string; border: string; bg: string; text: string }> = {
  1: { label: 'Conceptual',       border: 'border-blue-200 dark:border-blue-800',   bg: 'bg-blue-50 dark:bg-blue-900/20',   text: 'text-blue-700 dark:text-blue-400' },
  2: { label: 'Mathematical',     border: 'border-purple-200 dark:border-purple-800', bg: 'bg-purple-50 dark:bg-purple-900/20', text: 'text-purple-700 dark:text-purple-400' },
  3: { label: 'Pyomo',            border: 'border-indigo-200 dark:border-indigo-800', bg: 'bg-indigo-50 dark:bg-indigo-900/20', text: 'text-indigo-700 dark:text-indigo-400' },
  4: { label: 'Almost Complete',  border: 'border-orange-200 dark:border-orange-800', bg: 'bg-orange-50 dark:bg-orange-900/20', text: 'text-orange-700 dark:text-orange-400' },
}

export default function HintsTab({ task, hintsUsed, onReveal }: Props) {
  const [revealed, setRevealed] = useState(hintsUsed)
  const hints = [...task.hints].sort((a, b) => a.level - b.level)
  const canReveal = revealed < hints.length

  function reveal() {
    setRevealed(r => r + 1)
    onReveal()
  }

  if (hints.length === 0) {
    return <div className="p-4 text-sm text-gray-500 dark:text-gray-400">No hints for this task.</div>
  }

  return (
    <div className="flex flex-col gap-3 p-4">
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Each hint is more specific than the last. Reveal them one at a time.
      </p>

      {hints.map((hint, i) => {
        const isRevealed = i < revealed
        const meta = HINT_META[hint.level] ?? HINT_META[1]

        return (
          <div
            key={hint.level}
            className={`rounded-lg border p-3 transition-all ${
              isRevealed
                ? `${meta.border} ${meta.bg}`
                : 'border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`text-xs font-semibold uppercase tracking-wide ${
                  isRevealed ? meta.text : 'text-gray-400 dark:text-gray-500'
                }`}
              >
                Hint {hint.level} — {meta.label}
              </span>
              {!isRevealed && (
                <span className="text-xs text-gray-400 dark:text-gray-500">🔒 locked</span>
              )}
            </div>
            {isRevealed && (
              <p className="mt-2 text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                {hint.text}
              </p>
            )}
          </div>
        )
      })}

      {canReveal ? (
        <button
          onClick={reveal}
          className="self-start rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Reveal Hint {revealed + 1}
        </button>
      ) : (
        <p className="text-xs text-gray-400 dark:text-gray-500">
          All hints revealed. Try the Solution tab if you're still stuck.
        </p>
      )}
    </div>
  )
}
