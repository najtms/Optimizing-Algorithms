import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useAppData } from '../contexts/DataContext'
import { useProgress } from '../hooks/useProgress'
import ProblemTab from '../components/task/ProblemTab'
import FormulationTab from '../components/task/FormulationTab'
import CodeTab from '../components/task/CodeTab'
import HintsTab from '../components/task/HintsTab'
import SolutionTab from '../components/task/SolutionTab'
import ExplanationTab from '../components/task/ExplanationTab'
import type { Task } from '../types/task'

type TabId = 'problem' | 'formulation' | 'code' | 'hints' | 'solution' | 'explanation'

const TABS: { id: TabId; label: string }[] = [
  { id: 'problem', label: 'Problem' },
  { id: 'formulation', label: 'Formulation' },
  { id: 'code', label: 'Code' },
  { id: 'hints', label: 'Hints' },
  { id: 'solution', label: 'Solution' },
  { id: 'explanation', label: 'Explanation' },
]

const STATUS_COLOR: Record<string, string> = {
  completed: 'text-green-500',
  'in-progress': 'text-amber-500',
  'not-started': 'text-gray-400 dark:text-gray-600',
}
const STATUS_ICON: Record<string, string> = { completed: '✓', 'in-progress': '◐', 'not-started': '○' }
const DIFF_DOT: Record<string, string> = { easy: 'bg-green-400', medium: 'bg-amber-400', hard: 'bg-red-400' }

export default function TaskPage() {
  const { labId, taskId } = useParams<{ labId: string; taskId: string }>()
  const { curriculum, loadLabTasks, loading } = useAppData()
  const { getTask, recordAttempt, markComplete, revealHint } = useProgress()
  const navigate = useNavigate()

  const [tasks, setTasks] = useState<Task[]>([])
  const [tasksLoading, setTasksLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<TabId>('problem')

  const lab = curriculum?.labs.find(l => l.id === labId)
  const task = tasks.find(t => t.id === taskId)
  const taskProgress = getTask(taskId ?? '')

  useEffect(() => {
    if (!labId) return
    setTasksLoading(true)
    loadLabTasks(labId).then(t => { setTasks(t); setTasksLoading(false) })
  }, [labId, loadLabTasks])

  useEffect(() => { setActiveTab('problem') }, [taskId])

  if (loading || tasksLoading) {
    return <div className="flex h-64 items-center justify-center text-gray-500">Loading…</div>
  }

  if (!task || !lab) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-3">
        <p className="text-gray-500">Task not found.</p>
        <Link to={`/labs/${labId}`} className="text-sm text-indigo-600 hover:underline dark:text-indigo-400">← Back to Lab</Link>
      </div>
    )
  }

  const tabLabel = (t: typeof TABS[number]) =>
    t.id === 'code' && task.type === 'theory-quiz' ? 'Quiz' : t.label

  // Side-by-side view: problem left + editor right (not for quizzes which have no editor)
  const isCodeSplit = activeTab === 'code' && task.type !== 'theory-quiz'

  return (
    <div className="flex h-[calc(100vh-57px)] overflow-hidden">
      {/* Left: task list */}
      <aside className="hidden w-52 shrink-0 flex-col border-r border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950 lg:flex">
        <div className="border-b border-gray-100 px-4 py-3 dark:border-gray-800">
          <Link to={`/labs/${labId}`} className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            ← Lab {lab.number}
          </Link>
          <p className="mt-0.5 line-clamp-2 text-xs text-gray-500 dark:text-gray-400">{lab.shortTitle}</p>
        </div>
        <nav className="flex-1 overflow-y-auto py-2">
          {tasks.map(t => {
            const tp = getTask(t.id)
            const isActive = t.id === taskId
            return (
              <button key={t.id} onClick={() => navigate(`/labs/${labId}/tasks/${t.id}`)}
                className={`flex w-full items-center gap-2 px-3 py-2 text-left text-xs transition-colors ${
                  isActive
                    ? 'bg-indigo-50 font-medium text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300'
                    : 'text-gray-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800/50'
                }`}
              >
                <span className={`shrink-0 ${STATUS_COLOR[tp.status]}`}>{STATUS_ICON[tp.status]}</span>
                <span className="flex-1 line-clamp-2 leading-tight">{t.title}</span>
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${DIFF_DOT[t.difficulty]}`} />
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Center: tabbed workspace */}
      <main className="flex flex-1 flex-col overflow-hidden">
        {/* Tab bar */}
        <div className="flex shrink-0 items-center gap-0.5 border-b border-gray-200 bg-gray-50 px-2 dark:border-gray-700 dark:bg-gray-900">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`relative px-3 py-2.5 text-xs font-medium transition-colors ${
                activeTab === t.id
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100'
              }`}
            >
              {tabLabel(t)}
              {activeTab === t.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />
              )}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2 pr-2">
            <span className={`text-xs font-semibold ${STATUS_COLOR[taskProgress.status]}`}>
              {STATUS_ICON[taskProgress.status]}{' '}
              {taskProgress.status === 'not-started' ? 'Not started'
                : taskProgress.status === 'in-progress' ? `${taskProgress.attempts} attempt${taskProgress.attempts !== 1 ? 's' : ''}`
                : 'Complete'}
            </span>
          </div>
        </div>

        {/* Title bar */}
        <div className="shrink-0 border-b border-gray-100 px-4 py-2 dark:border-gray-800">
          <h1 className="line-clamp-1 text-sm font-semibold text-gray-900 dark:text-gray-100">{task.title}</h1>
        </div>

        {/* Content: split pane when on Code tab, single pane otherwise */}
        {isCodeSplit ? (
          <div className="flex flex-1 overflow-hidden">
            {/* Problem pane — scrollable */}
            <div className="w-[42%] shrink-0 overflow-y-auto border-r border-gray-200 dark:border-gray-700">
              <ProblemTab task={task} />
            </div>
            {/* Code pane — fills remaining width; CodeTab owns its h-full layout */}
            <div className="flex flex-1 flex-col overflow-hidden">
              <CodeTab task={task}
                onAttempt={() => recordAttempt(task.id)}
                onComplete={() => markComplete(task.id)}
                onSwitchToSolution={() => setActiveTab('solution')}
              />
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto">
            {activeTab === 'problem' && <ProblemTab task={task} />}
            {activeTab === 'formulation' && <FormulationTab task={task} />}
            {activeTab === 'code' && (
              <CodeTab task={task}
                onAttempt={() => recordAttempt(task.id)}
                onComplete={() => markComplete(task.id)}
                onSwitchToSolution={() => setActiveTab('solution')}
              />
            )}
            {activeTab === 'hints' && (
              <HintsTab task={task} hintsUsed={taskProgress.hintsUsed} onReveal={() => revealHint(task.id)} />
            )}
            {activeTab === 'solution' && <SolutionTab task={task} attempts={taskProgress.attempts} />}
            {activeTab === 'explanation' && <ExplanationTab task={task} />}
          </div>
        )}
      </main>

      {/* Right: hints rail — hidden in split-code view to give the editor maximum width */}
      {!isCodeSplit && (
        <aside className="hidden w-64 shrink-0 flex-col border-l border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950 xl:flex">
          <div className="border-b border-gray-100 px-4 py-3 dark:border-gray-800">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Hints</p>
          </div>
          <div className="flex-1 overflow-y-auto">
            <HintsTab task={task} hintsUsed={taskProgress.hintsUsed} onReveal={() => revealHint(task.id)} />
          </div>
          <div className="border-t border-gray-100 p-4 dark:border-gray-800">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Progress</p>
            <dl className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs text-gray-600 dark:text-gray-400">
              <dt>Attempts</dt><dd className="font-medium">{taskProgress.attempts}</dd>
              <dt>Hints used</dt><dd className="font-medium">{taskProgress.hintsUsed}</dd>
              <dt>Status</dt>
              <dd className={`font-medium ${STATUS_COLOR[taskProgress.status]}`}>{taskProgress.status}</dd>
            </dl>
          </div>
        </aside>
      )}
    </div>
  )
}
