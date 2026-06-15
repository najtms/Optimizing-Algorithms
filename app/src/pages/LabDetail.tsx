import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useAppData } from '../contexts/DataContext'
import { useProgress } from '../hooks/useProgress'
import { getLabProgress } from '../lib/progressCalc'
import type { Task } from '../types/task'

const STATUS_ICON: Record<string, string> = { completed: '✓', 'in-progress': '◐', 'not-started': '○' }
const STATUS_COLOR: Record<string, string> = {
  completed: 'text-green-600 dark:text-green-400',
  'in-progress': 'text-amber-500 dark:text-amber-400',
  'not-started': 'text-gray-400 dark:text-gray-500',
}
const DIFF_BADGE: Record<string, string> = {
  easy:   'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
  medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
  hard:   'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
}

type TabId = 'overview' | 'tasks'

export default function LabDetail() {
  const { labId } = useParams<{ labId: string }>()
  const { curriculum, conceptsData, loadLabTasks, loading } = useAppData()
  const { progress, getTask } = useProgress()
  const navigate = useNavigate()
  const [tasks, setTasks] = useState<Task[]>([])
  const [tasksLoading, setTasksLoading] = useState(true)
  const [tab, setTab] = useState<TabId>('overview')

  const lab = curriculum?.labs.find(l => l.id === labId)

  useEffect(() => {
    if (!labId) return
    setTasksLoading(true)
    loadLabTasks(labId).then(t => { setTasks(t); setTasksLoading(false) })
  }, [labId, loadLabTasks])

  if (loading) return <div className="flex h-64 items-center justify-center text-gray-500">Loading…</div>

  if (!lab) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-3">
        <p className="text-gray-500">Lab not found: {labId}</p>
        <Link to="/labs" className="text-sm text-indigo-600 hover:underline dark:text-indigo-400">← Back to Labs</Link>
      </div>
    )
  }

  const { completed, total, pct } = getLabProgress(lab.id, lab.estimatedTasks, progress)
  const labConcepts = conceptsData?.concepts.filter(c => lab.concepts.includes(c.id)) ?? []
  const prereqLabs = curriculum?.labs.filter(l => lab.prerequisites.includes(l.id)) ?? []

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-4">
        <Link to="/labs" className="text-sm text-indigo-600 hover:underline dark:text-indigo-400">← Labs</Link>
      </div>

      {/* Header */}
      <div className="mb-6 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
              Lab {lab.number} · {lab.track.replace('-', ' ')}
            </p>
            <h1 className="mt-1 text-xl font-bold text-gray-900 dark:text-gray-100">{lab.title}</h1>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-teal-700 dark:text-teal-400">{pct}%</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {completed}/{total} tasks · ~{lab.estimatedStudyMinutes} min
            </p>
          </div>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
          <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-4 flex gap-1 border-b border-gray-200 dark:border-gray-700">
        {(['overview', 'tasks'] as TabId[]).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium capitalize transition-colors ${
              tab === t
                ? 'border-b-2 border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
                : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
            <h2 className="mb-3 font-semibold text-gray-900 dark:text-gray-100">Concepts Covered</h2>
            {labConcepts.length > 0 ? (
              <ul className="space-y-2">
                {labConcepts.map(c => (
                  <li key={c.id} className="flex items-start gap-2">
                    <span className="mt-0.5 shrink-0 text-xs text-indigo-400">◆</span>
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{c.concept}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{c.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400">{lab.concepts.join(', ')}</p>
            )}
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
            <h2 className="mb-3 font-semibold text-gray-900 dark:text-gray-100">Prerequisites</h2>
            {prereqLabs.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400">No prerequisites — this is a starting point.</p>
            ) : (
              <ul className="space-y-1">
                {prereqLabs.map(p => (
                  <li key={p.id}>
                    <Link to={`/labs/${p.id}`}
                      className="flex items-center gap-2 rounded-md px-2 py-1 text-sm text-indigo-600 transition-colors hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-900/20"
                    >
                      <span>Lab {p.number}</span>
                      <span className="text-gray-500 dark:text-gray-400">— {p.shortTitle}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {tab === 'tasks' && (
        <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
          {tasksLoading ? (
            <div className="p-8 text-center text-sm text-gray-500">Loading tasks…</div>
          ) : tasks.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-gray-500 dark:text-gray-400">No tasks available yet for this lab.</p>
              <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                Content will be added as Phase 2 generation completes.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-100 dark:divide-gray-800">
              {tasks.map((task, i) => {
                const tp = getTask(task.id)
                return (
                  <li key={task.id}>
                    <button
                      onClick={() => navigate(`/labs/${labId}/tasks/${task.id}`)}
                      className="flex w-full items-center gap-4 px-6 py-4 text-left transition-colors hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <span className="w-5 shrink-0 text-center text-xs text-gray-400">{i + 1}</span>
                      <span className={`shrink-0 text-base ${STATUS_COLOR[tp.status]}`}>
                        {STATUS_ICON[tp.status]}
                      </span>
                      <span className="flex-1 text-sm font-medium text-gray-800 dark:text-gray-200">
                        {task.title}
                      </span>
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${DIFF_BADGE[task.difficulty]}`}>
                        {task.difficulty}
                      </span>
                      <span className="text-xs text-gray-400 dark:text-gray-500">~{task.estimatedMinutes}m</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
