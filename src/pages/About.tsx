import '../styles/about.css'

const CAPABILITIES: ReadonlyArray<string> = [
  'Ideas',
  'Development',
  'Deployment',
]

export function About() {
  return (
    <main className="page-main about-page">
      <section className="page-header" aria-labelledby="about-hero-title">
        <p className="page-eyebrow">ABOUT</p>
        <h1 id="about-hero-title" className="page-hero-title">
          A little about me.
        </h1>
        <p className="page-subtitle">Christian Jay Malong</p>
      </section>

      <section className="about-content" aria-label="Biography and focus areas">
        <div className="about-bio">
          <h2 className="about-bio-heading">
            From the first idea to the final detail.
          </h2>
          <p className="about-bio-copy">
            Your story belongs here. Add a short introduction about your
            background, what you build, and what you&apos;re looking for next.
          </p>
          <p className="about-bio-tag">BIO / TO BE ADDED</p>
        </div>

        <div className="about-pillars">
          <ul className="about-pillar-list">
            {CAPABILITIES.map((capability) => (
              <li key={capability} className="about-pillar-item">
                {capability}
              </li>
            ))}
          </ul>

          <div className="about-experience">
            <h3 className="about-experience-title">Experience</h3>
            <p className="about-experience-copy">
              Experience details to be added.
            </p>
          </div>
        </div>
      </section>

      <footer className="page-footer page-footer--divided">
        <span className="page-footer-text">Christian Jay Malong</span>
        <span className="page-footer-text">About / CIJ</span>
      </footer>
    </main>
  )
}

export default About
