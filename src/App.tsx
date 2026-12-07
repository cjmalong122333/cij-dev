import { useCallback, useEffect, useRef, useState } from 'react'
import { AmbientBackground } from './components/AmbientBackground'
import { Navbar, type PageId } from './components/Navbar'
import { About } from './pages/About'
import { Certifications } from './pages/Certifications'
import { HireMe } from './pages/HireMe'
import { Home } from './pages/Home'
import { Project } from './pages/Project'
import './App.css'

const SECTION_ORDER: ReadonlyArray<PageId> = [
  'home',
  'about',
  'certification',
  'projects',
  'hire-me',
]

const PAGE_TO_PATH: Record<PageId, string> = {
  home: '/',
  about: '/about',
  certification: '/certification',
  projects: '/projects',
  'hire-me': '/hire-me',
}

function resolvePageFromPath(pathname: string, hash = ''): PageId {
  const hashTarget = hash.replace(/^#/, '').toLowerCase()
  if (
    hashTarget === 'home' ||
    hashTarget === 'about' ||
    hashTarget === 'certification' ||
    hashTarget === 'projects' ||
    hashTarget === 'hire-me'
  ) {
    return hashTarget
  }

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

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true
  )
}

function scrollToSection(page: PageId, behavior: ScrollBehavior) {
  if (page === 'home') {
    window.scrollTo({ top: 0, behavior })
    return
  }
  const target = document.getElementById(page)
  if (target) {
    target.scrollIntoView({ behavior, block: 'start' })
  }
}

export function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    resolvePageFromPath(window.location.pathname, window.location.hash),
  )
  const [isScrolled, setIsScrolled] = useState(false)
  const activePageRef = useRef<PageId>(activePage)
  const scrollLockUntilRef = useRef(0)
  const dissolveTimerRef = useRef<number | null>(null)
  const [dissolvingPage, setDissolvingPage] = useState<PageId | null>(null)

  useEffect(() => {
    activePageRef.current = activePage
  }, [activePage])

  const triggerDissolve = useCallback((page: PageId) => {
    if (prefersReducedMotion()) return
    if (dissolveTimerRef.current !== null) {
      window.clearTimeout(dissolveTimerRef.current)
    }
    setDissolvingPage(null)
    window.requestAnimationFrame(() => {
      setDissolvingPage(page)
      dissolveTimerRef.current = window.setTimeout(() => {
        setDissolvingPage(null)
        dissolveTimerRef.current = null
      }, 280)
    })
  }, [])

  // Initial deep-link scroll on mount
  useEffect(() => {
    const initialPage = resolvePageFromPath(
      window.location.pathname,
      window.location.hash,
    )
    if (initialPage !== 'home') {
      scrollLockUntilRef.current = Date.now() + 300
      window.requestAnimationFrame(() => {
        scrollToSection(initialPage, 'auto')
      })
    }
  }, [])

  // Sync with browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const nextPage = resolvePageFromPath(
        window.location.pathname,
        window.location.hash,
      )
      setActivePage(nextPage)
      scrollLockUntilRef.current = Date.now() + 750
      scrollToSection(nextPage, prefersReducedMotion() ? 'auto' : 'smooth')
      triggerDissolve(nextPage)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [triggerDissolve])

  // Reveal sections as they enter the viewport
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-page-section]'),
    )
    if (sections.length === 0) return

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      sections.forEach((section) => section.classList.add('is-revealed'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    )

    sections.forEach((section) => {
      if (!section.classList.contains('is-revealed')) {
        observer.observe(section)
      }
    })

    return () => observer.disconnect()
  }, [])

  // Scroll-spy & sticky navbar state
  useEffect(() => {
    let rafId = 0

    const updateScrollState = () => {
      rafId = 0
      const scrollY = window.scrollY
      setIsScrolled(scrollY > 12)

      if (Date.now() < scrollLockUntilRef.current) {
        return
      }

      let nextPage: PageId = 'home'
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight

      if (scrollY <= 24) {
        nextPage = 'home'
      } else if (maxScroll > 0 && scrollY >= maxScroll - 20) {
        nextPage = 'hire-me'
      } else {
        const triggerLine = Math.max(104, window.innerHeight * 0.32)
        for (const pageId of SECTION_ORDER) {
          const el = document.getElementById(pageId)
          if (!el) continue
          const rect = el.getBoundingClientRect()
          if (rect.top <= triggerLine) {
            nextPage = pageId
          }
        }
      }

      if (nextPage !== activePageRef.current) {
        activePageRef.current = nextPage
        setActivePage(nextPage)
        const targetPath = PAGE_TO_PATH[nextPage]
        if (window.location.pathname !== targetPath) {
          window.history.replaceState(null, '', targetPath)
        }
      }
    }

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateScrollState)
      }
    }

    const handleScrollEnd = () => {
      scrollLockUntilRef.current = 0
      handleScroll()
    }

    updateScrollState()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    window.addEventListener('scrollend', handleScrollEnd, { passive: true })

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId)
      }
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      window.removeEventListener('scrollend', handleScrollEnd)
    }
  }, [])

  useEffect(() => {
    return () => {
      if (dissolveTimerRef.current !== null) {
        window.clearTimeout(dissolveTimerRef.current)
      }
    }
  }, [])

  const navigate = useCallback(
    (page: PageId) => {
      const targetPath = PAGE_TO_PATH[page]
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath)
      }
      activePageRef.current = page
      setActivePage(page)
      scrollLockUntilRef.current = Date.now() + 750

      const targetSection = document.getElementById(page)
      targetSection?.classList.add('is-revealed')

      scrollToSection(page, prefersReducedMotion() ? 'auto' : 'smooth')
      triggerDissolve(page)
    },
    [triggerDissolve],
  )

  return (
    <div className="app-shell">
      <AmbientBackground isHome={activePage === 'home'} />

      <div className="app-frame">
        <Navbar
          activePage={activePage}
          isScrolled={isScrolled}
          onNavigate={navigate}
        />

        <main
          className="page-main page-stream"
          data-dissolving-page={dissolvingPage ?? undefined}
        >
          <Home onNavigate={navigate} />
          <About />
          <Certifications />
          <Project />
          <HireMe />
        </main>

        <footer className="page-footer page-footer--divided">
          <span className="page-footer-text">Christian Jay Malong</span>
          <span className="page-footer-text">Portfolio / CIJ</span>
        </footer>
      </div>
    </div>
  )
}

export default App
