import KaTeXRenderer from '../KaTeXRenderer'
import type { Task } from '../../types/task'

interface Props {
  task: Task
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
        {label}
      </p>
      <div className="text-sm leading-relaxed text-gray-800 dark:text-gray-200">{children}</div>
    </div>
  )
}

export default function FormulationTab({ task }: Props) {
  const { formulation } = task
  return (
    <div className="space-y-3 p-4">
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Mathematical formulation rendered with KaTeX. Each symbol corresponds to a variable or
        constraint in the Code tab.
      </p>

      <Section label="Decision Variables">
        <KaTeXRenderer text={formulation.variables} />
      </Section>

      <Section label="Objective Function">
        <div className="flex items-center gap-2 flex-wrap">
          <KaTeXRenderer text={formulation.objective} />
          {formulation.sense && (
            <span className="rounded bg-indigo-50 px-2 py-0.5 text-xs text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
              {formulation.sense}
            </span>
          )}
        </div>
      </Section>

      <Section label="Constraints">
        <KaTeXRenderer text={formulation.constraints} />
      </Section>

      <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2 dark:border-gray-800 dark:bg-gray-800/50">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Solver:{' '}
          <code className="font-mono text-indigo-600 dark:text-indigo-400">
            {task.validation.solver}
          </code>
        </p>
      </div>
    </div>
  )
}
