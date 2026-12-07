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
    <main className="page-main certification-page">
      <section className="page-header" aria-labelledby="certification-hero-title">
        <p className="page-eyebrow">02 / CERTIFICATION</p>
        <h1 id="certification-hero-title" className="page-hero-title">
          Always learning.
        </h1>
        <p className="page-subtitle">
          A space for the credentials behind the work.
        </p>
      </section>

      <section className="certification-section" aria-label="Certifications list">
        <ul className="certification-list">
          {CERTIFICATIONS.map((item) => (
            <li key={item.id} className="certification-row">
              <div className="certification-info">
                <h2 className="certification-title">{item.title}</h2>
                <p className="certification-desc">{item.description}</p>
              </div>
              <span className="certification-status">{item.status}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer className="page-footer page-footer--divided">
        <span className="page-footer-text">Christian Jay Malong</span>
        <span className="page-footer-text">Certification / CIJ</span>
      </footer>
    </main>
  )
}

export default Certifications
