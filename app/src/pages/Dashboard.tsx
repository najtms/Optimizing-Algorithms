import { Link } from 'react-router-dom'
import { useAppData } from '../contexts/DataContext'
import { useProgress } from '../hooks/useProgress'
import { getTrackStats, getRecentActivity, getLastWorkedTask, overallPct } from '../lib/progressCalc'

const TRACK_BAR: Record<string, string> = {
  foundations:    'bg-emerald-500',
  linear:         'bg-blue-500',
  'mixed-integer':'bg-purple-500',
  network:        'bg-orange-500',
  convex:         'bg-indigo-500',
  conic:          'bg-rose-500',
}

function Bar({ pct, color }: { pct: number; color: string }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
      <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} />
    </div>
  )
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts
  const m = Math.floor(diff / 60000)
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

export default function Dashboard() {
  const { curriculum, loading, error } = useAppData()
  const { progress } = useProgress()

  if (loading) {
    return <div className="flex h-64 items-center justify-center text-gray-500">Loading curriculum…</div>
  }

  if (error || !curriculum) {
    return (
      <div className="flex h-64 items-center justify-center text-red-600 dark:text-red-400">
        {error ?? 'Failed to load curriculum.'}
      </div>
    )
  }

  const trackStats = getTrackStats(curriculum, progress)
  const overall = overallPct(curriculum, progress)
  const recent = getRecentActivity(progress)
  const lastTask = getLastWorkedTask(progress)

  const upcoming = curriculum.labs
    .filter(lab => {
      if (lab.prerequisites.length === 0) return false
      return lab.prerequisites.some(prereqId =>
        Object.entries(progress).some(([id, p]) => id.startsWith(`${prereqId}-t`) && p.status === 'completed'),
      )
    })
    .slice(0, 3)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Your optimization learning progress
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Overall */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900 dark:text-gray-100">Overall Progress</h2>
              <span className="text-2xl font-bold text-teal-700 dark:text-teal-400">{overall}%</span>
            </div>
            <Bar pct={overall} color="bg-teal-600" />
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              {Object.values(progress).filter(p => p.status === 'completed').length} of{' '}
              {curriculum.labs.reduce((s, l) => s + l.estimatedTasks, 0)} tasks completed
            </p>
          </div>

          {/* Tracks */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
            <h2 className="mb-4 font-semibold text-gray-900 dark:text-gray-100">Tracks</h2>
            <div className="space-y-4">
              {trackStats.map(track => (
                <div key={track.id}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-gray-700 dark:text-gray-300">{track.name}</span>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">{track.pct}%</span>
                  </div>
                  <Bar pct={track.pct} color={TRACK_BAR[track.id] ?? 'bg-gray-500'} />
                  <p className="mt-0.5 text-xs text-gray-400 dark:text-gray-500">
                    {track.completed}/{track.total} tasks
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Continue / start CTA */}
          {lastTask ? (
            <Link
              to={`/labs/${lastTask.split('-t')[0]}/tasks/${lastTask}`}
              className="flex items-center justify-between rounded-xl border border-teal-200 bg-teal-50 px-6 py-4 transition-colors hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-900/20 dark:hover:bg-teal-900/30"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">Continue where you left off</p>
                <p className="mt-0.5 font-mono text-sm text-teal-900 dark:text-teal-300">{lastTask}</p>
              </div>
              <span className="text-2xl text-teal-500">→</span>
            </Link>
          ) : (
            <Link
              to="/labs/lab3"
              className="flex items-center justify-between rounded-xl border border-teal-200 bg-teal-50 px-6 py-4 transition-colors hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-900/20"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">Get started</p>
                <p className="mt-0.5 text-sm text-teal-900 dark:text-teal-300">Lab 3 — Pyomo Modeling Basics</p>
              </div>
              <span className="text-2xl text-teal-500">→</span>
            </Link>
          )}
        </div>

        <div className="space-y-6">
          {/* Recent activity */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
            <h2 className="mb-3 font-semibold text-gray-900 dark:text-gray-100">Recent Activity</h2>
            {recent.length === 0 ? (
              <p className="text-sm text-gray-400 dark:text-gray-500">No activity yet.</p>
            ) : (
              <ul className="space-y-1">
                {recent.map(item => (
                  <li key={item.taskId}>
                    <Link
                      to={`/labs/${item.labId}/tasks/${item.taskId}`}
                      className="flex items-center justify-between rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <span className="font-mono text-gray-700 dark:text-gray-300">{item.taskId}</span>
                      <span className="shrink-0 text-xs text-gray-400 dark:text-gray-500">{timeAgo(item.time)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Upcoming topics */}
          {upcoming.length > 0 && (
            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
              <h2 className="mb-3 font-semibold text-gray-900 dark:text-gray-100">Upcoming Topics</h2>
              <ul className="space-y-1">
                {upcoming.map(lab => (
                  <li key={lab.id}>
                    <Link
                      to={`/labs/${lab.id}`}
                      className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <span className="text-gray-400">→</span>
                      <span className="text-gray-700 dark:text-gray-300">{lab.shortTitle}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
