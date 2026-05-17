import { Routes, Route } from 'react-router'
import AppShell from './components/layout/AppShell'
import Home from './routes/home'
import Upload from './routes/upload'
import Setup from './routes/setup'
import ProjectPage from './routes/project.$id'

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route index element={<Home />} />
        <Route path="upload" element={<Upload />} />
        <Route path="setup" element={<Setup />} />
        <Route path="project/:id" element={<ProjectPage />} />
      </Routes>
    </AppShell>
  )
}
