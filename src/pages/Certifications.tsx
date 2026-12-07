import '../styles/certification.css'

export interface CertificationItem {
  id: string
  title: string
  description: string
  status: string
}

const CERTIFICATIONS: ReadonlyArray<CertificationItem> = [
  {
    id: 'cert-1',
    title: 'Certification title to be added',
    description: 'Add the issuer, date, and credential link.',
    status: 'AWAITING DETAILS',
  },
  {
    id: 'cert-2',
    title: 'Certification title to be added',
    description: 'Add the issuer, date, and credential link.',
    status: 'AWAITING DETAILS',
  },
  {
    id: 'cert-3',
    title: 'Certification title to be added',
    description: 'Add the issuer, date, and credential link.',
    status: 'AWAITING DETAILS',
  },
]

export function Certifications() {
  return (
    <section
      id="certification"
      data-page-section="certification"
      className="page-section page-section--divided certification-page"
      aria-labelledby="certification-hero-title"
    >
      <div className="page-header">
        <p className="page-eyebrow">02 / CERTIFICATION</p>
        <h2 id="certification-hero-title" className="page-hero-title">
          Always learning.
        </h2>
        <p className="page-subtitle">
          A space for the credentials behind the work.
        </p>
      </div>

      <div className="certification-section" aria-label="Certifications list">
        <ul className="certification-list">
          {CERTIFICATIONS.map((item) => (
            <li key={item.id} className="certification-row">
              <div className="certification-info">
                <h3 className="certification-title">{item.title}</h3>
                <p className="certification-desc">{item.description}</p>
              </div>
              <span className="certification-status">{item.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Certifications
