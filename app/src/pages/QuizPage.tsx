import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppData } from '../contexts/DataContext'

const QUIZ_TYPES = [
  { id: 'topic', label: 'Topic Quiz', description: 'Questions for one optimization track.', icon: '📚' },
  { id: 'lab',   label: 'Lab Quiz',   description: 'Questions drawn from a specific lab.',  icon: '🔬' },
  { id: 'exam',  label: 'Final Exam', description: 'Mixed questions from all topics — 30% coding, 30% formulation, 20% theory, 20% debugging.', icon: '🎓' },
]

export default function QuizPage() {
  const { curriculum, loading } = useAppData()
  const [selected, setSelected] = useState<string | null>(null)

  if (loading) return <div className="flex h-64 items-center justify-center text-gray-500">Loading…</div>

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Quiz Mode</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Test your understanding across all optimization topics.
        </p>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {QUIZ_TYPES.map(qt => (
          <button key={qt.id} onClick={() => setSelected(qt.id)}
            className={`flex flex-col gap-2 rounded-xl border p-4 text-left transition-all ${
              selected === qt.id
                ? 'border-indigo-400 bg-indigo-50 dark:border-indigo-600 dark:bg-indigo-900/30'
                : 'border-gray-200 bg-white hover:border-gray-300 dark:border-gray-700 dark:bg-gray-900'
            }`}
          >
            <span className="text-2xl">{qt.icon}</span>
            <span className="font-semibold text-gray-900 dark:text-gray-100">{qt.label}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">{qt.description}</span>
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 dark:border-amber-800 dark:bg-amber-900/20">
        <div className="flex items-start gap-3">
          <span className="text-2xl">⚙️</span>
          <div>
            <p className="font-semibold text-amber-800 dark:text-amber-300">Quiz bank coming in Phase 2</p>
            <p className="mt-1 text-sm text-amber-700 dark:text-amber-400">
              Quiz files will be at{' '}
              <code className="font-mono text-xs">generated/quizzes/*.quiz.json</code> once Phase 2
              content generation completes. In the meantime, practise with the Code tab inside each task.
            </p>
          </div>
        </div>
      </div>

      {curriculum && (
        <div className="mt-6">
          <h2 className="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
            Labs with tasks available now
          </h2>
          <div className="flex flex-wrap gap-2">
            {['lab3', 'lab4', 'lab7', 'lab11'].map(id => {
              const lab = curriculum.labs.find(l => l.id === id)
              if (!lab) return null
              return (
                <Link key={id} to={`/labs/${id}`}
                  className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-sm text-indigo-700 transition-colors hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300"
                >
                  Lab {lab.number} — {lab.shortTitle}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
