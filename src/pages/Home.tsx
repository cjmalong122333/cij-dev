import type { PageId } from '../components/Navbar'
import { TypingWords } from '../components/TypingWords'
import '../styles/home.css'

interface HomeProps {
  onNavigate: (page: PageId) => void
}

const HOME_PILLARS: ReadonlyArray<string> = [
  'Ideas',
  'Development',
  'Deployment',
]

const HOME_HIGHLIGHTS: ReadonlyArray<{ label: string; target: PageId }> = [
  { label: 'Projects', target: 'projects' },
  { label: 'Certifications', target: 'certification' },
  { label: 'Experience', target: 'about' },
]

export function Home({ onNavigate }: HomeProps) {
  return (
    <section
      id="home"
      data-page-section="home"
      className="page-section home-page is-revealed"
      aria-labelledby="home-hero-title"
    >
      <section className="home-hero" aria-labelledby="home-hero-title">
        <h1 id="home-hero-title" className="home-hero-title">
          Christian Jay
          <br />
          Malong
        </h1>
        <TypingWords words={HOME_PILLARS} className="home-hero-typing" />
      </section>

      <section className="home-highlights" aria-label="Portfolio sections">
        {HOME_HIGHLIGHTS.map((item) => (
          <button
            key={item.label}
            type="button"
            className="home-highlight-card"
            onClick={() => onNavigate(item.target)}
          >
            <span className="home-highlight-label">{item.label}</span>
          </button>
        ))}
      </section>
    </section>
  )
}

export default Home
