export type PageId = 'home' | 'about' | 'certification' | 'projects' | 'hire-me'

interface NavbarProps {
  activePage: PageId
  onNavigate: (page: PageId) => void
}

const CENTER_NAV_ITEMS: ReadonlyArray<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'certification', label: 'Certification' },
  { id: 'projects', label: 'Projects' },
]

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  return (
    <header className="navbar">
      <button
        type="button"
        className="navbar-brand"
        onClick={() => onNavigate('home')}
        aria-label="CIJ Home"
      >
        CIJ
      </button>

      <nav className="navbar-links" aria-label="Primary navigation">
        {CENTER_NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id
          return (
            <button
              key={item.id}
              type="button"
              className={`navbar-link${isActive ? ' is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          )
        })}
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
