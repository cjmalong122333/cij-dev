import '../styles/project.css'

export interface ProjectItem {
  number: string
  title: string
  description: string
  status: string
}

const PROJECTS: ReadonlyArray<ProjectItem> = [
  {
    number: '01',
    title: 'Project title to be added',
    description: 'Add a short summary, your role, and a project link.',
    status: 'AWAITING DETAILS',
  },
  {
    number: '02',
    title: 'Project title to be added',
    description: 'Add a short summary, your role, and a project link.',
    status: 'AWAITING DETAILS',
  },
  {
    number: '03',
    title: 'Project title to be added',
    description: 'Add a short summary, your role, and a project link.',
    status: 'AWAITING DETAILS',
  },
]

export function Project() {
  return (
    <main className="page-main project-page">
      <section className="page-header" aria-labelledby="projects-hero-title">
        <p className="page-eyebrow">03 / PROJECTS</p>
        <h1 id="projects-hero-title" className="page-hero-title">
          Ideas into practice.
        </h1>
        <p className="page-subtitle">
          A collection of work, from development to deployment.
        </p>
      </section>

      <section className="project-section" aria-label="Projects list">
        <ul className="project-list">
          {PROJECTS.map((project) => (
            <li key={project.number} className="project-row">
              <div className="project-main">
                <span className="project-index">{project.number}</span>
                <div className="project-info">
                  <h2 className="project-title">{project.title}</h2>
                  <p className="project-desc">{project.description}</p>
                </div>
              </div>
              <span className="project-status">{project.status}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer className="page-footer page-footer--divided">
        <span className="page-footer-text">Christian Jay Malong</span>
        <span className="page-footer-text">Projects / CIJ</span>
      </footer>
    </main>
  )
}

export default Project
