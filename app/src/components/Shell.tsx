import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { useProfMode } from '../contexts/ProfModeContext'

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/labs', label: 'Labs', end: false },
  { to: '/quiz', label: 'Quiz', end: false },
  { to: '/progress', label: 'Progress', end: false },
]

export default function Shell({ children }: { children: ReactNode }) {
  const { profMode, toggle } = useProfMode()

  return (
    <div className="flex min-h-screen flex-col">
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur dark:border-gray-800 dark:bg-gray-950/95">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-3">
        <NavLink to="/" className="flex items-center gap-2 font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
          <span className="text-lg">◆</span>
          <span className="text-base tracking-tight">OptiLearn</span>
        </NavLink>

        <nav className="flex gap-0.5">
          {NAV.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto">
          <button
            onClick={toggle}
            aria-pressed={profMode}
            className={`flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
              profMode
                ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-600 dark:bg-amber-900/30 dark:text-amber-300'
                : 'border-gray-300 text-gray-600 hover:border-gray-400 dark:border-gray-700 dark:text-gray-400'
            }`}
            title="Toggle Professor Mode — reveals original lab solutions"
          >
            <span className="text-base leading-none">{profMode ? '🎓' : '👤'}</span>
            <span>Prof Mode</span>
            <span className={`h-2 w-2 rounded-full transition-colors ${profMode ? 'bg-amber-500' : 'bg-gray-300 dark:bg-gray-600'}`} />
          </button>
        </div>
      </div>
    </header>
    <main className="flex-1">{children}</main>
    </div>
  )
}
