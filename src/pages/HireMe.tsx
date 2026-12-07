import { useState, type FormEvent } from 'react'
import '../styles/hireme.css'

interface InquiryFormState {
  name: string
  email: string
  details: string
}

const INITIAL_FORM: InquiryFormState = {
  name: '',
  email: '',
  details: '',
}

export function HireMe() {
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.details.trim()) {
      return
    }
    setSubmitted(true)
    setForm(INITIAL_FORM)
  }

  return (
    <main className="page-main hireme-page">
      <section className="page-header" aria-labelledby="hireme-hero-title">
        <p className="page-eyebrow">04 / HIRE ME</p>
        <h1 id="hireme-hero-title" className="page-hero-title">
          Let&rsquo;s build something.
        </h1>
        <p className="page-subtitle">
          Have an idea, a project, or an opportunity? Let&apos;s talk.
        </p>
      </section>

      <section className="hireme-layout" aria-label="Contact and inquiry form">
        <div className="hireme-intro">
          <h2 className="hireme-intro-heading">Start with a hello.</h2>
          <p className="hireme-intro-copy">
            Tell me what you have in mind, what you need, and when you&apos;d
            like to get started.
          </p>

          <div className="hireme-email-block">
            <p className="hireme-email-label">PREFER EMAIL?</p>
            <p className="hireme-email-value">Email address to be added</p>
          </div>
        </div>

        <form className="hireme-form" onSubmit={handleSubmit}>
          <div className="hireme-form-row">
            <label className="hireme-field">
              <span className="hireme-field-label">Your name</span>
              <input
                type="text"
                name="name"
                required
                placeholder="Name"
                value={form.name}
                onChange={(e) => {
                  setSubmitted(false)
                  setForm((prev) => ({ ...prev, name: e.target.value }))
                }}
              />
            </label>

            <label className="hireme-field">
              <span className="hireme-field-label">Email address</span>
              <input
                type="email"
                name="email"
                required
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => {
                  setSubmitted(false)
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }}
              />
            </label>
          </div>

          <label className="hireme-field hireme-field--full">
            <span className="hireme-field-label">Tell me about your project</span>
            <textarea
              name="details"
              rows={4}
              required
              placeholder="A little about the idea, scope, and timeline..."
              value={form.details}
              onChange={(e) => {
                setSubmitted(false)
                setForm((prev) => ({ ...prev, details: e.target.value }))
              }}
            />
          </label>

          <div className="hireme-form-actions">
            <p className="hireme-form-note" role="status" aria-live="polite">
              {submitted
                ? 'Inquiry noted. Thank you for reaching out!'
                : "Let's turn an idea into something real."}
            </p>
            <button type="submit" className="hireme-submit-btn">
              Send inquiry
            </button>
          </div>
        </form>
      </section>

      <footer className="page-footer page-footer--divided">
        <span className="page-footer-text">Christian Jay Malong</span>
        <span className="page-footer-text">Hire me / CIJ</span>
      </footer>
    </main>
  )
}

export default HireMe
