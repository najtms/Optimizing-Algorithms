import { useState } from 'react'
import Editor from '@monaco-editor/react'
import { useProfMode } from '../../contexts/ProfModeContext'
import type { Task } from '../../types/task'

interface Props {
  task: Task
  attempts: number
}

const AUTO_UNLOCK_AFTER = 3

export default function SolutionTab({ task, attempts }: Props) {
  const { profMode } = useProfMode()
  const [manualUnlock, setManualUnlock] = useState(false)

  const unlocked = manualUnlock || attempts >= AUTO_UNLOCK_AFTER

  if (!unlocked) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 p-10 text-center">
        <span className="text-5xl">🔒</span>
        <div className="max-w-xs">
          <p className="font-semibold text-gray-800 dark:text-gray-200">Solution is locked</p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Auto-unlocks after {AUTO_UNLOCK_AFTER} attempts
            {attempts > 0 && ` (${attempts} so far)`}.
          </p>
        </div>
        <button
          onClick={() => setManualUnlock(true)}
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Reveal Anyway
        </button>
      </div>
    )
  }

  const showOriginal =
    profMode && task.professor.hasOriginalSolution && task.professor.originalLabSolution

  return (
    <div className="flex flex-col gap-4 p-4">
      {profMode && !task.professor.hasOriginalSolution && (
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-600 dark:border-gray-700 dark:bg-gray-800/50 dark:text-gray-400">
          🎓 <strong>Professor Mode:</strong> original answer cell was empty in this notebook (
          {task.professor.originalLabReference}).
        </div>
      )}

      {showOriginal ? (
        <>
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-700 dark:bg-amber-900/20 dark:text-amber-300">
            🎓 <strong>Professor Mode</strong> — side-by-side with original ({task.professor.originalLabReference}).
            Scenarios differ; the optimization pattern is the same.
          </div>
          <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
            <div className="flex flex-col gap-1">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Generated Solution</p>
              <div className="h-72 overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
                <Editor language="python" value={task.solution} height="100%" theme="vs-dark"
                  options={{ readOnly: true, minimap: { enabled: false }, fontSize: 12, padding: { top: 8, bottom: 8 }, scrollBeyondLastLine: false }} />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Original Lab Solution</p>
              <div className="h-72 overflow-hidden rounded-lg border border-amber-200 dark:border-amber-700">
                <Editor language="python" value={task.professor.originalLabSolution!} height="100%" theme="vs-dark"
                  options={{ readOnly: true, minimap: { enabled: false }, fontSize: 12, padding: { top: 8, bottom: 8 }, scrollBeyondLastLine: false }} />
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="monaco-container overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
          <Editor language="python" value={task.solution} height="100%" theme="vs-dark"
            options={{ readOnly: true, minimap: { enabled: false }, fontSize: 13, padding: { top: 12, bottom: 12 }, scrollBeyondLastLine: false }} />
        </div>
      )}
    </div>
  )
}
