import { useAppData } from '../contexts/DataContext'
import { useProgress } from '../hooks/useProgress'
import { getTrackStats, getLabProgress } from '../lib/progressCalc'

const TRACK_BAR: Record<string, string> = {
  foundations: 'bg-emerald-500',
  linear: 'bg-blue-500',
  'mixed-integer': 'bg-purple-500',
  network: 'bg-orange-500',
  convex: 'bg-indigo-500',
  conic: 'bg-rose-500',
}

function Bar({ pct, color }: { pct: number; color: string }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
    </div>
  )
}

export default function ProgressPage() {
  const { curriculum, loading, error } = useAppData()
  const { progress } = useProgress()

  if (loading) return <div className="flex h-64 items-center justify-center text-gray-500">Loading…</div>
  if (error || !curriculum) {
    return (
      <div className="flex h-64 items-center justify-center text-red-600">
        {error ?? 'Failed to load curriculum.'}
      </div>
    )
  }

  const trackStats = getTrackStats(curriculum, progress)
  const totalCompleted = Object.values(progress).filter(p => p.status === 'completed').length
  const totalTasks = curriculum.labs.reduce((s, l) => s + l.estimatedTasks, 0)
  const totalAttempts = Object.values(progress).reduce((s, p) => s + p.attempts, 0)
  const totalHints = Object.values(progress).reduce((s, p) => s + p.hintsUsed, 0)

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Progress</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Your learning statistics across all 12 labs.
        </p>
      </div>

      {/* Summary cards */}
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: 'Tasks Completed', value: `${totalCompleted}/${totalTasks}` },
          { label: 'Total Attempts',  value: totalAttempts },
          { label: 'Hints Used',      value: totalHints },
          { label: 'Avg Attempts / Task', value: totalCompleted > 0 ? (totalAttempts / totalCompleted).toFixed(1) : '—' },
        ].map(s => (
          <div key={s.label} className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
            <p className="text-xs text-gray-500 dark:text-gray-400">{s.label}</p>
            <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-gray-100">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Track mastery */}
      <div className="mb-8 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
        <h2 className="mb-4 font-semibold text-gray-900 dark:text-gray-100">Track Mastery</h2>
        <div className="space-y-5">
          {trackStats.map(track => (
            <div key={track.id}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="font-medium text-gray-800 dark:text-gray-200">{track.name}</span>
                <span className="text-gray-500 dark:text-gray-400">
                  {track.completed}/{track.total} · {track.pct}%
                </span>
              </div>
              <Bar pct={track.pct} color={TRACK_BAR[track.id] ?? 'bg-gray-500'} />
            </div>
          ))}
        </div>
      </div>

      {/* Per-lab table */}
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
        <div className="border-b border-gray-100 px-6 py-3 dark:border-gray-800">
          <h2 className="font-semibold text-gray-900 dark:text-gray-100">Per-Lab Breakdown</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-xs text-gray-500 dark:border-gray-800 dark:text-gray-400">
                <th className="px-6 py-2 font-medium">Lab</th>
                <th className="px-4 py-2 font-medium">Topic</th>
                <th className="px-4 py-2 text-right font-medium">Done</th>
                <th className="px-4 py-2 text-right font-medium">Total</th>
                <th className="px-6 py-2 text-right font-medium">%</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {curriculum.labs.map(lab => {
                const { completed, total, pct } = getLabProgress(lab.id, lab.estimatedTasks, progress)
                return (
                  <tr key={lab.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <td className="px-6 py-3 font-medium text-gray-900 dark:text-gray-100">Lab {lab.number}</td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{lab.shortTitle}</td>
                    <td className="px-4 py-3 text-right tabular-nums text-gray-700 dark:text-gray-300">{completed}</td>
                    <td className="px-4 py-3 text-right tabular-nums text-gray-500 dark:text-gray-400">{total}</td>
                    <td className="px-6 py-3 text-right">
                      <span className={`font-semibold tabular-nums ${
                        pct === 100 ? 'text-green-600 dark:text-green-400'
                        : pct > 0   ? 'text-indigo-600 dark:text-indigo-400'
                        :              'text-gray-400 dark:text-gray-500'
                      }`}>
                        {pct}%
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
