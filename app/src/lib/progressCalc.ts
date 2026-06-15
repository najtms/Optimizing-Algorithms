import type { ProgressStore } from '../types/progress'
import type { Curriculum } from '../types/curriculum'

export interface TrackStats {
  id: string
  name: string
  completed: number
  total: number
  pct: number
}

export interface RecentItem {
  taskId: string
  labId: string
  time: number
  status: string
}

function labFromTaskId(taskId: string): string | null {
  return taskId.match(/^(lab\d+)-t/)?.[1] ?? null
}

export function getTrackStats(curriculum: Curriculum, progress: ProgressStore): TrackStats[] {
  return curriculum.tracks.map(track => {
    const total = curriculum.labs
      .filter(l => track.labs.includes(l.id))
      .reduce((s, l) => s + l.estimatedTasks, 0)
    const completed = Object.entries(progress).filter(([id, p]) => {
      const lab = labFromTaskId(id)
      return lab && track.labs.includes(lab) && p.status === 'completed'
    }).length
    const pct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0
    return { id: track.id, name: track.name, completed, total, pct }
  })
}

export function getLabProgress(
  labId: string,
  estimatedTasks: number,
  progress: ProgressStore,
): { completed: number; total: number; pct: number } {
  const completed = Object.entries(progress).filter(
    ([id, p]) => labFromTaskId(id) === labId && p.status === 'completed',
  ).length
  const total = estimatedTasks
  const pct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0
  return { completed, total, pct }
}

export function getRecentActivity(progress: ProgressStore, limit = 5): RecentItem[] {
  return Object.entries(progress)
    .filter(([, p]) => p.lastAttemptAt || p.completionTime)
    .map(([id, p]) => ({
      taskId: id,
      labId: labFromTaskId(id) ?? '',
      time: p.completionTime ?? p.lastAttemptAt ?? 0,
      status: p.status,
    }))
    .sort((a, b) => b.time - a.time)
    .slice(0, limit)
}

export function getLastWorkedTask(progress: ProgressStore): string | null {
  const inProgress = Object.entries(progress)
    .filter(([, p]) => p.status === 'in-progress' && p.lastAttemptAt)
    .sort(([, a], [, b]) => (b.lastAttemptAt ?? 0) - (a.lastAttemptAt ?? 0))
  return inProgress[0]?.[0] ?? null
}

export function overallPct(curriculum: Curriculum, progress: ProgressStore): number {
  const total = curriculum.labs.reduce((s, l) => s + l.estimatedTasks, 0)
  const done = Object.values(progress).filter(p => p.status === 'completed').length
  return total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0
}
