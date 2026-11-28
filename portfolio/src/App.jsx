import { useLayoutEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import Sidebar from './components/Sidebar'
import About from './pages/About'
import Contact from './pages/Contact'
import Experience from './pages/Experience'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import { runGsapContext } from './utils/motion'

export default function App() {
  const location = useLocation()
  const pageRef = useRef(null)
  const mainRef = useRef(null)
  const isHome = location.pathname === '/'
  const isProjectDetail = location.pathname.startsWith('/projects/')

  useLayoutEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: 'instant' })
    }

    return runGsapContext(pageRef, (gsap) => {
      gsap.fromTo(
        pageRef.current,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.32,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      )
    })
  }, [location.pathname])

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-bg text-text md:flex-row">
      {!isProjectDetail && <Sidebar />}
      <main
        ref={mainRef}
        className={`flex-1 overflow-y-auto scroll-smooth ${isHome ? 'home-grid-bg' : 'page-grid-bg'}`}
      >
        <div
          key={location.pathname}
          ref={pageRef}
          className={`mx-auto w-full px-6 md:px-10 ${
            isHome
              ? 'flex min-h-full max-w-5xl flex-col justify-center py-8 md:py-10'
              : isProjectDetail
                ? 'flex min-h-full max-w-7xl flex-col justify-center py-8 md:py-10'
                : 'max-w-4xl py-8 md:py-12'
          }`}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:projectId" element={<ProjectDetail />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}
