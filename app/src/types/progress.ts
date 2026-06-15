export type TaskStatus = 'not-started' | 'in-progress' | 'completed'

export interface TaskProgress {
  status: TaskStatus
  attempts: number
  hintsUsed: number
  completionTime?: number
  lastAttemptAt?: number
}

export type ProgressStore = Record<string, TaskProgress>
