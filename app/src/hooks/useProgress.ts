import { useState, useCallback } from 'react'
import type { ProgressStore, TaskProgress, TaskStatus } from '../types/progress'

const KEY = 'optilearn_progress'

function loadStore(): ProgressStore {
  try { const r = localStorage.getItem(KEY); return r ? JSON.parse(r) : {} } catch { return {} }
}

function saveStore(store: ProgressStore) {
  try { localStorage.setItem(KEY, JSON.stringify(store)) } catch {}
}

const EMPTY: TaskProgress = { status: 'not-started', attempts: 0, hintsUsed: 0 }

export function useProgress() {
  const [progress, setProgress] = useState<ProgressStore>(loadStore)

  const getTask = useCallback((id: string): TaskProgress =>
    progress[id] ?? { ...EMPTY }, [progress])

  const recordAttempt = useCallback((id: string) => {
    setProgress(prev => {
      const cur = prev[id] ?? EMPTY
      const next = {
        ...prev,
        [id]: { ...cur, status: 'in-progress' as TaskStatus, attempts: cur.attempts + 1, lastAttemptAt: Date.now() },
      }
      saveStore(next)
      return next
    })
  }, [])

  const markComplete = useCallback((id: string) => {
    setProgress(prev => {
      const cur = prev[id] ?? EMPTY
      const next = { ...prev, [id]: { ...cur, status: 'completed' as TaskStatus, completionTime: Date.now() } }
      saveStore(next)
      return next
    })
  }, [])

  const revealHint = useCallback((id: string) => {
    setProgress(prev => {
      const cur = prev[id] ?? EMPTY
      const next = { ...prev, [id]: { ...cur, hintsUsed: cur.hintsUsed + 1 } }
      saveStore(next)
      return next
    })
  }, [])

  const resetTask = useCallback((id: string) => {
    setProgress(prev => {
      const next = { ...prev, [id]: { ...EMPTY } }
      saveStore(next)
      return next
    })
  }, [])

  return { progress, getTask, recordAttempt, markComplete, revealHint, resetTask }
}
