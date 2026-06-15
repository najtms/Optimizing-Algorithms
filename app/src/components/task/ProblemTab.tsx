import MarkdownRenderer from '../MarkdownRenderer'
import type { Task } from '../../types/task'

interface Props {
  task: Task
}

const DIFFICULTY_COLORS = {
  easy: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
  medium: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  hard: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
}

const TYPE_LABELS: Record<string, string> = {
  'fill-in-blank': 'Fill in the Blank',
  'complete-formulation': 'Complete Formulation',
  debugging: 'Debugging',
  'theory-quiz': 'Concept Check',
}

export default function ProblemTab({ task }: Props) {
  return (
    <div className="space-y-4 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${DIFFICULTY_COLORS[task.difficulty]}`}>
          {task.difficulty}
        </span>
        <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
          {TYPE_LABELS[task.type] ?? task.type}
        </span>
        <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
          ~{task.estimatedMinutes} min
        </span>
      </div>

      <MarkdownRenderer>{task.problem}</MarkdownRenderer>

      {task.tips.length > 0 && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 dark:border-blue-800 dark:bg-blue-900/20">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-400">
            Tips
          </p>
          <ul className="space-y-1">
            {task.tips.map((tip, i) => (
              <li key={i} className="flex gap-2 text-sm text-blue-800 dark:text-blue-300">
                <span className="shrink-0 text-blue-400">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {task.concepts.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
            Concepts
          </p>
          <div className="flex flex-wrap gap-1.5">
            {task.concepts.map(c => (
              <span
                key={c}
                className="rounded border border-gray-200 bg-gray-50 px-2 py-0.5 font-mono text-xs text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
