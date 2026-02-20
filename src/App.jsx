import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import GuiaList from './pages/GuiaList'
import GuiaDetail from './pages/GuiaDetail'
import ReceptesList from './pages/ReceptesList'
import ReceptaDetail from './pages/ReceptaDetail'
import ProjectesList from './pages/ProjectesList'
import ProjecteDetail from './pages/ProjecteDetail'
import Quiz from './pages/Quiz'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/guia" element={<GuiaList />} />
        <Route path="/guia/:slug" element={<GuiaDetail />} />
        <Route path="/receptes" element={<ReceptesList />} />
        <Route path="/receptes/:slug" element={<ReceptaDetail />} />
        <Route path="/projectes" element={<ProjectesList />} />
        <Route path="/projectes/:slug" element={<ProjecteDetail />} />
        <Route path="/quiz" element={<Quiz />} />
      </Routes>
    </Layout>
  )
}

export default App
