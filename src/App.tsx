import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import DocumentTitle from './components/DocumentTitle'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import CmsPage from './pages/CmsPage'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <DocumentTitle />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<CmsPage slug="home" />} />
          <Route path="home" element={<Navigate to="/" replace />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<BlogPostPage />} />
          <Route path=":slug" element={<CmsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
