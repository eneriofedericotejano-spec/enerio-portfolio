import { lazy, Suspense, useLayoutEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Experience = lazy(() => import('./pages/Experience'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Projects = lazy(() => import('./pages/Projects'))
const Skills = lazy(() => import('./pages/Skills'))
const Testimonials = lazy(() => import('./pages/Testimonials'))

export default function App() {
  const location = useLocation()
  const mainRef = useRef(null)
  const isHome = location.pathname === '/'
  const isProjectDetail = location.pathname.startsWith('/projects/')

  useLayoutEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <div className="flex min-h-dvh flex-col bg-bg text-text md:h-dvh md:flex-row md:overflow-hidden">
      {!isProjectDetail && <Sidebar />}
      <main
        ref={mainRef}
        className={`flex-1 md:overflow-y-auto md:scroll-smooth ${isHome ? 'home-grid-bg' : 'page-grid-bg'}`}
      >
        <div
          key={location.pathname}
          className={`mx-auto w-full px-5 sm:px-6 md:px-10 ${
            isHome
              ? 'flex min-h-full max-w-5xl flex-col justify-center py-8 md:py-10'
              : isProjectDetail
                ? 'flex min-h-full max-w-7xl flex-col justify-center py-8 md:py-10'
                : 'max-w-4xl py-8 md:py-12'
          }`}
        >
          <Suspense fallback={<div className="min-h-[40vh]" aria-hidden="true" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:projectId" element={<ProjectDetail />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </div>
      </main>
    </div>
  )
}
