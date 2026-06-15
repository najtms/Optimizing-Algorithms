import { useState, useCallback } from 'react'
import Editor from '@monaco-editor/react'
import type { Task, Blank } from '../../types/task'

interface Props {
  task: Task
  onComplete: () => void
  onAttempt: () => void
  onSwitchToSolution: () => void
}

function checkBlank(input: string, blank: Blank): boolean {
  const v = input.trim()
  if (v === blank.answer) return true
  return blank.acceptable?.some(a => a === v) ?? false
}

function FillInBlankTab({ task, onComplete, onAttempt }: Omit<Props, 'onSwitchToSolution'>) {
  const [inputs, setInputs] = useState<Record<string, string>>({})
  const [results, setResults] = useState<Record<string, boolean | null>>({})
  const [checked, setChecked] = useState(false)

  const handleCheck = useCallback(() => {
    onAttempt()
    const next: Record<string, boolean | null> = {}
    let allCorrect = true
    for (const blank of task.blanks ?? []) {
      const correct = checkBlank(inputs[blank.id] ?? '', blank)
      next[blank.id] = correct
      if (!correct) allCorrect = false
    }
    setResults(next)
    setChecked(true)
    if (allCorrect) onComplete()
  }, [inputs, task.blanks, onAttempt, onComplete])

  const handleReset = useCallback(() => {
    setInputs({})
    setResults({})
    setChecked(false)
  }, [])

  const allCorrect = checked && (task.blanks ?? []).every(b => results[b.id] === true)

  return (
    <div className="flex h-full flex-col">
      {/* Editor — flex-1 + min-h-0 lets Monaco fill the column without overflowing */}
      <div className="min-h-0 flex-1 overflow-hidden border-b border-gray-200 dark:border-gray-700">
        <Editor
          language="python"
          value={task.starterCode}
          height="100%"
          theme="vs-dark"
          options={{
            readOnly: true,
            minimap: { enabled: false },
            fontSize: 13,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            wordWrap: 'off',
            padding: { top: 12, bottom: 12 },
          }}
        />
      </div>

      {/* Blanks panel — fixed-height footer that scrolls if needed */}
      <div className="shrink-0 overflow-y-auto p-4">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
            Fill in the blanks
          </p>
          {(task.blanks ?? []).map(blank => (
            <div key={blank.id} className="flex items-start gap-3">
              <div className="flex-1">
                <label
                  htmlFor={`blank-${blank.id}`}
                  className="mb-1 block text-xs text-gray-600 dark:text-gray-400"
                >
                  <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                    {blank.id}
                  </span>
                  {' — '}
                  {blank.label}
                </label>
                <input
                  id={`blank-${blank.id}`}
                  type="text"
                  value={inputs[blank.id] ?? ''}
                  onChange={e => setInputs(p => ({ ...p, [blank.id]: e.target.value }))}
                  className={`w-full rounded border px-3 py-1.5 font-mono text-sm outline-none transition-colors focus:ring-2 ${
                    results[blank.id] === true
                      ? 'border-green-400 bg-green-50 text-green-900 focus:ring-green-300 dark:bg-green-900/20 dark:text-green-200'
                      : results[blank.id] === false
                      ? 'border-red-400 bg-red-50 text-red-900 focus:ring-red-300 dark:bg-red-900/20 dark:text-red-200'
                      : 'border-gray-300 bg-white focus:border-indigo-400 focus:ring-indigo-200 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100'
                  }`}
                  placeholder="your answer…"
                  aria-invalid={results[blank.id] === false}
                  aria-describedby={results[blank.id] != null ? `blank-${blank.id}-status` : undefined}
                  onKeyDown={e => { if (e.key === 'Enter') handleCheck() }}
                />
              </div>
              {results[blank.id] != null && (
                <div
                  id={`blank-${blank.id}-status`}
                  aria-live="polite"
                  className={`mt-6 text-lg font-bold ${results[blank.id] ? 'text-green-500' : 'text-red-500'}`}
                >
                  {results[blank.id] ? '✓' : '✗'}
                </div>
              )}
            </div>
          ))}
        </div>

        {allCorrect && (
          <div role="status" className="mt-3 rounded-lg border border-green-300 bg-green-50 p-3 text-sm text-green-800 dark:border-green-700 dark:bg-green-900/30 dark:text-green-300">
            All blanks correct — task marked complete!
          </div>
        )}
        {checked && !allCorrect && (
          <div role="alert" className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-700 dark:bg-red-900/30 dark:text-red-300">
            Some blanks are incorrect. Check the highlighted fields or reveal a hint.
          </div>
        )}

        <div className="mt-3 flex gap-2">
          <button
            onClick={handleCheck}
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 active:bg-indigo-800"
          >
            Check Answers
          </button>
          <button
            onClick={handleReset}
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

function TheoryQuizTab({ task, onComplete, onAttempt }: Omit<Props, 'onSwitchToSolution'>) {
  const [selected, setSelected] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)

  if (!task.quiz) {
    return <div className="p-4 text-sm text-gray-500">No quiz data for this task.</div>
  }

  const { choices, answer, rationale } = task.quiz
  const correct = selected === answer

  const handleSubmit = () => {
    if (selected == null) return
    onAttempt()
    setSubmitted(true)
    if (correct) onComplete()
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Select the best answer:
      </p>

      <fieldset className="space-y-2">
        {choices.map((choice, i) => {
          const isSelected = selected === i
          const isCorrect = i === answer
          let cls = 'border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600'
          if (submitted && isCorrect) cls = 'border-green-400 bg-green-50 dark:border-green-600 dark:bg-green-900/20'
          else if (submitted && isSelected && !isCorrect) cls = 'border-red-400 bg-red-50 dark:border-red-600 dark:bg-red-900/20'
          else if (isSelected) cls = 'border-indigo-400 bg-indigo-50 dark:border-indigo-600 dark:bg-indigo-900/20'

          return (
            <label
              key={i}
              className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${cls} ${submitted ? 'cursor-default' : ''}`}
            >
              <input
                type="radio"
                name="quiz-choice"
                value={i}
                checked={isSelected}
                disabled={submitted}
                onChange={() => setSelected(i)}
                className="mt-0.5 accent-indigo-600"
              />
              <span className="text-sm text-gray-800 dark:text-gray-200">
                {choice}
                {submitted && isCorrect && (
                  <span className="ml-2 font-semibold text-green-600 dark:text-green-400"> ✓</span>
                )}
                {submitted && isSelected && !isCorrect && (
                  <span className="ml-2 font-semibold text-red-600 dark:text-red-400"> ✗</span>
                )}
              </span>
            </label>
          )
        })}
      </fieldset>

      {submitted && (
        <div
          className={`rounded-lg border p-3 text-sm ${
            correct
              ? 'border-green-300 bg-green-50 text-green-800 dark:border-green-700 dark:bg-green-900/30 dark:text-green-300'
              : 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
          }`}
        >
          <p className="mb-1 font-semibold">{correct ? 'Correct!' : 'Not quite.'}</p>
          <p>{rationale}</p>
        </div>
      )}

      <div className="flex gap-2">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={selected == null}
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-40"
          >
            Submit Answer
          </button>
        ) : (
          <button
            onClick={() => { setSelected(null); setSubmitted(false) }}
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300"
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  )
}

function EditableCodeTab({ task, onSwitchToSolution }: Pick<Props, 'task' | 'onSwitchToSolution'>) {
  const [code, setCode] = useState(task.starterCode)
  return (
    <div className="flex h-full flex-col">
      {/* Context banner */}
      {task.type === 'debugging' && (
        <div className="shrink-0 border-b border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-800 dark:border-amber-700 dark:bg-amber-900/20 dark:text-amber-300">
          This code contains a bug. Edit it to fix it, then compare with the solution.
        </div>
      )}
      {task.type === 'complete-formulation' && (
        <div className="shrink-0 border-b border-indigo-200 bg-indigo-50 px-4 py-2 text-sm text-indigo-800 dark:border-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-300">
          Write the complete Pyomo formulation. Use the Problem panel on the left and the Formulation tab as your guide.
        </div>
      )}

      {/* Editor — fills all remaining vertical space */}
      <div className="min-h-0 flex-1 overflow-hidden">
        <Editor
          language="python"
          value={code}
          height="100%"
          theme="vs-dark"
          onChange={v => setCode(v ?? '')}
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            wordWrap: 'off',
            padding: { top: 12, bottom: 12 },
          }}
        />
      </div>

      {/* Action bar */}
      <div className="shrink-0 flex gap-2 border-t border-gray-200 p-3 dark:border-gray-700">
        <button
          onClick={onSwitchToSolution}
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Compare with Solution
        </button>
        <button
          onClick={() => setCode(task.starterCode)}
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default function CodeTab(props: Props) {
  const { task } = props
  if (task.type === 'fill-in-blank') return <FillInBlankTab {...props} />
  if (task.type === 'theory-quiz') return <TheoryQuizTab {...props} />
  return <EditableCodeTab task={task} onSwitchToSolution={props.onSwitchToSolution} />
}
