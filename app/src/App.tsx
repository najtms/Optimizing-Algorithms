import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ProfModeProvider } from './contexts/ProfModeContext'
import { DataProvider } from './contexts/DataContext'
import Shell from './components/Shell'
import Dashboard from './pages/Dashboard'
import LabsCatalog from './pages/LabsCatalog'
import LabDetail from './pages/LabDetail'
import TaskPage from './pages/TaskPage'
import QuizPage from './pages/QuizPage'
import ProgressPage from './pages/ProgressPage'

export default function App() {
  return (
    <HashRouter>
      <ProfModeProvider>
        <DataProvider>
          <Shell>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/labs" element={<LabsCatalog />} />
              <Route path="/labs/:labId" element={<LabDetail />} />
              <Route path="/labs/:labId/tasks/:taskId" element={<TaskPage />} />
              <Route path="/quiz" element={<QuizPage />} />
              <Route path="/progress" element={<ProgressPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Shell>
        </DataProvider>
      </ProfModeProvider>
    </HashRouter>
  )
}
