import { Route, Routes } from 'react-router'
import SiteLayout from './components/SiteLayout'
import AboutPage from './pages/AboutPage'
import ArchivePage from './pages/ArchivePage'
import Home from './pages/Home'
import NotFoundPage from './pages/NotFoundPage'
import PostPage from './pages/PostPage'
import './App.css'

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="chinese" element={<ArchivePage category="chinese" />} />
        <Route path="english" element={<ArchivePage category="english" />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="post/:slug" element={<PostPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
