export interface LabTrack {
  id: string
  name: string
  labs: string[]
}

export interface LabEntry {
  id: string
  number: number
  title: string
  shortTitle: string
  topic: string
  track: string
  concepts: string[]
  prerequisites: string[]
  estimatedTasks: number
  estimatedStudyMinutes: number
}

export interface CurriculumEdge {
  from: string
  to: string
  reason: string
}

export interface Curriculum {
  title: string
  source: string
  description: string
  tracks: LabTrack[]
  labs: LabEntry[]
  edges: CurriculumEdge[]
  suggestedOrder: string[]
}

export interface Concept {
  id: string
  concept: string
  description: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  prerequisites: string[]
  relatedLabs: string[]
  topic: string
}

export interface ConceptsFile {
  schema: string
  source: string
  count: number
  concepts: Concept[]
}
