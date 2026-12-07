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
    <section
      id="projects"
      data-page-section="projects"
      className="page-section page-section--divided project-page"
      aria-labelledby="projects-hero-title"
    >
      <div className="page-header">
        <p className="page-eyebrow">03 / PROJECTS</p>
        <h2 id="projects-hero-title" className="page-hero-title">
          Ideas into practice.
        </h2>
        <p className="page-subtitle">
          A collection of work, from development to deployment.
        </p>
      </div>

      <div className="project-section" aria-label="Projects list">
        <ul className="project-list">
          {PROJECTS.map((project) => (
            <li key={project.number} className="project-row">
              <div className="project-main">
                <span className="project-index">{project.number}</span>
                <div className="project-info">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                </div>
              </div>
              <span className="project-status">{project.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Project
