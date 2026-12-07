import { useCallback, useEffect, useState } from 'react'
import { Navbar, type PageId } from './components/Navbar'
import { About } from './pages/About'
import { Certifications } from './pages/Certifications'
import { HireMe } from './pages/HireMe'
import { Home } from './pages/Home'
import { Project } from './pages/Project'
import './App.css'

const PAGE_TO_PATH: Record<PageId, string> = {
  home: '/',
  about: '/about',
  certification: '/certification',
  projects: '/projects',
  'hire-me': '/hire-me',
}

function resolvePageFromPath(pathname: string): PageId {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/'
  switch (normalized) {
    case '/about':
      return 'about'
    case '/certification':
    case '/certifications':
      return 'certification'
    case '/projects':
    case '/project':
      return 'projects'
    case '/hire-me':
      return 'hire-me'
    default:
      return 'home'
  }
}

export function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    resolvePageFromPath(window.location.pathname),
  )

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(resolvePageFromPath(window.location.pathname))
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = useCallback((page: PageId) => {
    const targetPath = PAGE_TO_PATH[page]
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath)
    }
    setActivePage(page)
    window.scrollTo({ top: 0 })
  }, [])

  const renderPage = () => {
    switch (activePage) {
      case 'about':
        return <About />
      case 'certification':
        return <Certifications />
      case 'projects':
        return <Project />
      case 'hire-me':
        return <HireMe />
      case 'home':
      default:
        return <Home onNavigate={navigate} />
    }
  }

  return (
    <div className="app-shell">
      <div
        className={`ambient-rings${activePage === 'home' ? ' ambient-rings--home' : ''}`}
        aria-hidden="true"
      >
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="app-frame">
        <Navbar activePage={activePage} onNavigate={navigate} />
        {renderPage()}
      </div>
    </div>
  )
}

export default App
