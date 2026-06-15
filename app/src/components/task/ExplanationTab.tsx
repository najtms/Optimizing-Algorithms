import MarkdownRenderer from '../MarkdownRenderer'
import type { Task } from '../../types/task'

interface Props {
  task: Task
}

export default function ExplanationTab({ task }: Props) {
  return (
    <div className="space-y-4 p-4">
      <MarkdownRenderer>{task.explanation}</MarkdownRenderer>

      <div className="rounded-lg border border-gray-100 bg-gray-50 p-3 dark:border-gray-800 dark:bg-gray-800/50">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
          Validation metadata
        </p>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-gray-600 dark:text-gray-400">
          <dt>Solver</dt>
          <dd>
            <code className="font-mono text-indigo-600 dark:text-indigo-400">
              {task.validation.solver}
            </code>
          </dd>
          <dt>Expected status</dt>
          <dd>
            <code className="font-mono">{task.validation.expectedStatus}</code>
          </dd>
          {task.validation.expectedObjective != null && (
            <>
              <dt>Expected objective</dt>
              <dd>
                <code className="font-mono">{task.validation.expectedObjective}</code>
              </dd>
            </>
          )}
          <dt>Validated</dt>
          <dd>{task.validation.validated ? '✓ Yes' : '⏳ Pending solver run'}</dd>
        </dl>
      </div>
    </div>
  )
}
