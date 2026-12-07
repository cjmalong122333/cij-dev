import { useCallback, useLayoutEffect, useRef } from 'react'
import logoImg from '../assets/logo.png'

export type PageId = 'home' | 'about' | 'certification' | 'projects' | 'hire-me'

interface NavbarProps {
  activePage: PageId
  isScrolled: boolean
  onNavigate: (page: PageId) => void
}

const CENTER_NAV_ITEMS: ReadonlyArray<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'certification', label: 'Certification' },
  { id: 'projects', label: 'Projects' },
]

export function Navbar({ activePage, isScrolled, onNavigate }: NavbarProps) {
  const linksRef = useRef<HTMLElement | null>(null)
  const linkElsRef = useRef<Partial<Record<PageId, HTMLButtonElement | null>>>({})

  const syncIndicator = useCallback(() => {
    const navEl = linksRef.current
    if (!navEl) return

    const activeEl = linkElsRef.current[activePage]
    if (!activeEl || activePage === 'hire-me') {
      navEl.style.setProperty('--indicator-opacity', '0')
      return
    }

    navEl.style.setProperty('--indicator-x', `${activeEl.offsetLeft}px`)
    navEl.style.setProperty(
      '--indicator-y',
      `${activeEl.offsetTop + activeEl.offsetHeight - 2}px`,
    )
    navEl.style.setProperty('--indicator-w', `${activeEl.offsetWidth}px`)
    navEl.style.setProperty('--indicator-opacity', '1')
  }, [activePage])

  useLayoutEffect(() => {
    syncIndicator()

    const navEl = linksRef.current
    if (!navEl || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', syncIndicator)
      return () => window.removeEventListener('resize', syncIndicator)
    }

    const observer = new ResizeObserver(syncIndicator)
    observer.observe(navEl)
    window.addEventListener('resize', syncIndicator)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', syncIndicator)
    }
  }, [syncIndicator])

  return (
    <header className={`navbar${isScrolled ? ' is-scrolled' : ''}`}>
      <button
        type="button"
        className="navbar-brand"
        onClick={() => onNavigate('home')}
        aria-label="CIJ Home"
      >
        <img
          src={logoImg}
          alt=""
          width={784}
          height={609}
          className="navbar-brand-logo"
        />
      </button>

      <nav
        ref={linksRef}
        className="navbar-links"
        aria-label="Primary navigation"
      >
        {CENTER_NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id
          return (
            <button
              key={item.id}
              ref={(el) => {
                linkElsRef.current[item.id] = el
              }}
              type="button"
              className={`navbar-link${isActive ? ' is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          )
        })}
        <span className="navbar-indicator" aria-hidden="true" />
      </nav>

      <button
        type="button"
        className={`navbar-link navbar-cta${activePage === 'hire-me' ? ' is-active' : ''}`}
        aria-current={activePage === 'hire-me' ? 'page' : undefined}
        onClick={() => onNavigate('hire-me')}
      >
        Hire me
      </button>
    </header>
  )
}

export default Navbar
