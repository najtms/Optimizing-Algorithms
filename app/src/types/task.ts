export type TaskType = 'fill-in-blank' | 'complete-formulation' | 'debugging' | 'theory-quiz'
export type Difficulty = 'easy' | 'medium' | 'hard'

export interface Blank {
  id: string
  label: string
  answer: string
  acceptable?: string[]
}

export interface Quiz {
  choices: string[]
  answer: number
  rationale: string
}

export interface Hint {
  level: number
  type: string
  text: string
}

export interface Formulation {
  variables: string
  objective: string
  constraints: string
  sense?: string
}

export interface Professor {
  originalLabReference: string
  originalLabSolution: string | null
  hasOriginalSolution: boolean
}

export interface Validation {
  solver: string
  expectedStatus: string
  expectedObjective: number | null
  tolerance: number
  validated: boolean
}

export interface Task {
  id: string
  title: string
  lab: string
  labTitle: string
  topic: string
  type: TaskType
  difficulty: Difficulty
  concepts: string[]
  estimatedMinutes: number
  problem: string
  formulation: Formulation
  starterCode: string
  blanks?: Blank[]
  quiz?: Quiz
  tips: string[]
  hints: Hint[]
  solution: string
  explanation: string
  professor: Professor
  validation: Validation
}

export interface LabTasksFile {
  lab: string
  labTitle: string
  schema?: string
  note?: string
  tasks: Task[]
}
