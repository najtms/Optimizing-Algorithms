import { Link } from 'react-router-dom'
import { useAppData } from '../contexts/DataContext'
import { useProgress } from '../hooks/useProgress'
import { getLabProgress } from '../lib/progressCalc'
import type { LabEntry } from '../types/curriculum'
import type { ProgressStore } from '../types/progress'

const TRACK_BADGE: Record<string, string> = {
  foundations:     'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
  linear:          'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  'mixed-integer': 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300',
  network:         'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300',
  convex:          'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300',
  conic:           'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300',
}

const TRACK_BAR: Record<string, string> = {
  foundations: 'bg-emerald-500',
  linear: 'bg-blue-500',
  'mixed-integer': 'bg-purple-500',
  network: 'bg-orange-500',
  convex: 'bg-indigo-500',
  conic: 'bg-rose-500',
}

function isUnlocked(lab: LabEntry, allLabs: LabEntry[], progress: ProgressStore): boolean {
  if (lab.prerequisites.length === 0) return true
  return lab.prerequisites.some(prereqId => {
    const prereq = allLabs.find(l => l.id === prereqId)
    if (!prereq) return true
    const { completed } = getLabProgress(prereqId, prereq.estimatedTasks, progress)
    return completed > 0
  })
}

interface CardProps { lab: LabEntry; allLabs: LabEntry[]; progress: ProgressStore }

function LabCard({ lab, allLabs, progress }: CardProps) {
  const { completed, total, pct } = getLabProgress(lab.id, lab.estimatedTasks, progress)
  const unlocked = isUnlocked(lab, allLabs, progress)
  const badge = TRACK_BADGE[lab.track] ?? 'bg-gray-100 text-gray-700'
  const bar = TRACK_BAR[lab.track] ?? 'bg-gray-500'

  return (
    <Link
      to={`/labs/${lab.id}`}
      className={`group flex flex-col rounded-xl border bg-white p-5 transition-all hover:shadow-md dark:bg-gray-900 ${
        unlocked
          ? 'border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600'
          : 'border-gray-200 opacity-70 dark:border-gray-700'
      }`}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-gray-400 dark:text-gray-500">Lab {lab.number}</p>
          <h3 className="mt-0.5 font-semibold leading-snug text-gray-900 group-hover:text-teal-700 dark:text-gray-100 dark:group-hover:text-teal-400">
            {lab.shortTitle}
          </h3>
        </div>
        {!unlocked && (
          <span className="shrink-0 text-lg text-gray-400 dark:text-gray-500" title="Complete prerequisites first">🔒</span>
        )}
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5">
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${badge}`}>
          {lab.track.replace('-', ' ')}
        </span>
      </div>

      <div className="mt-auto">
        <div className="mb-1 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>{total} tasks · ~{lab.estimatedStudyMinutes} min</span>
          <span className="font-semibold text-gray-700 dark:text-gray-300">{pct}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
          <div className={`h-full rounded-full ${bar}`} style={{ width: `${pct}%` }} />
        </div>
        {completed > 0 && (
          <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">{completed}/{total} completed</p>
        )}
      </div>
    </Link>
  )
}

export default function LabsCatalog() {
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

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Labs</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          12 labs across 6 tracks — {curriculum.labs.reduce((s, l) => s + l.estimatedTasks, 0)} total tasks
        </p>
      </div>

      {curriculum.tracks.map(track => {
        const trackLabs = curriculum.labs.filter(l => l.track === track.id)
        return (
          <section key={track.id} className="mb-8">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
              {track.name}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {trackLabs.map(lab => (
                <LabCard key={lab.id} lab={lab} allLabs={curriculum.labs} progress={progress} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
