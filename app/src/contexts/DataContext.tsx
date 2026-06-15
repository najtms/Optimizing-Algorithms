import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react'
import type { ReactNode } from 'react'
import type { Curriculum, ConceptsFile } from '../types/curriculum'
import type { Task, LabTasksFile } from '../types/task'

const BASE = import.meta.env.BASE_URL

interface DataCtx {
  curriculum: Curriculum | null
  conceptsData: ConceptsFile | null
  loading: boolean
  error: string | null
  loadLabTasks: (labId: string) => Promise<Task[]>
}

const DataContext = createContext<DataCtx>({
  curriculum: null,
  conceptsData: null,
  loading: true,
  error: null,
  loadLabTasks: async () => [],
})

export function DataProvider({ children }: { children: ReactNode }) {
  const [curriculum, setCurriculum] = useState<Curriculum | null>(null)
  const [conceptsData, setConceptsData] = useState<ConceptsFile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const cache = useRef(new Map<string, Task[]>())

  useEffect(() => {
    Promise.all([
      fetch(`${BASE}generated/curriculum.json`).then(r => {
        if (!r.ok) throw new Error('curriculum.json not found')
        return r.json()
      }),
      fetch(`${BASE}generated/concepts.json`).then(r => {
        if (!r.ok) throw new Error('concepts.json not found')
        return r.json()
      }),
    ])
      .then(([cur, con]) => { setCurriculum(cur); setConceptsData(con) })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const loadLabTasks = useCallback(async (labId: string): Promise<Task[]> => {
    if (cache.current.has(labId)) return cache.current.get(labId)!
    try {
      const res = await fetch(`${BASE}generated/samples/${labId}.tasks.json`)
      if (res.ok) {
        const data: LabTasksFile = await res.json()
        cache.current.set(labId, data.tasks)
        return data.tasks
      }
    } catch {}
    cache.current.set(labId, [])
    return []
  }, [])

  return (
    <DataContext.Provider value={{ curriculum, conceptsData, loading, error, loadLabTasks }}>
      {children}
    </DataContext.Provider>
  )
}

export const useAppData = () => useContext(DataContext)
