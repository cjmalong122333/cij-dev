import '../styles/about.css'

const CAPABILITIES: ReadonlyArray<string> = [
  'Ideas',
  'Development',
  'Deployment',
]

export function About() {
  return (
    <section
      id="about"
      data-page-section="about"
      className="page-section page-section--divided about-page"
      aria-labelledby="about-hero-title"
    >
      <div className="page-header">
        <p className="page-eyebrow">ABOUT</p>
        <h2 id="about-hero-title" className="page-hero-title">
          A little about me.
        </h2>
        <p className="page-subtitle">Christian Jay Malong</p>
      </div>

      <div className="about-content" aria-label="Biography and focus areas">
        <div className="about-bio">
          <h3 className="about-bio-heading">
            From the first idea to the final detail.
          </h3>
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
            <h4 className="about-experience-title">Experience</h4>
            <p className="about-experience-copy">
              Experience details to be added.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
