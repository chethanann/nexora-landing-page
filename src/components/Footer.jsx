import { useState } from 'react'
import { FOOTER_COLUMNS } from '../data/landingData'
import { ArrowRightIcon, CheckIcon, NexoraLogo } from './Icons'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ onOpenModal }) {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [error, setError] = useState('')

  const handleSubscribe = (event) => {
    event.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setError('Please enter a valid work email address.')
      return
    }
    setError('')
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <a href="#top" className="footer-logo-link" aria-label="Nexora back to top">
            <NexoraLogo />
          </a>
          <p className="footer-tagline">
            Product analytics, automated customer playbooks, and predictive revenue
            intelligence in one modern workspace.
          </p>

          <form className="footer-newsletter" onSubmit={handleSubscribe} noValidate>
            <label htmlFor="footer-email" className="newsletter-label">
              Product updates &amp; release notes
            </label>
            <div className="newsletter-input-group">
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                  if (subscribed) setSubscribed(false)
                }}
                placeholder="you@company.com"
                className="newsletter-input"
                aria-invalid={Boolean(error)}
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Subscribe
                <ArrowRightIcon size={14} />
              </button>
            </div>
            {error && <p className="newsletter-feedback newsletter-feedback--error">{error}</p>}
            {subscribed && (
              <p className="newsletter-feedback newsletter-feedback--success">
                <CheckIcon size={14} />
                Subscribed! Watch your inbox for our monthly product digest.
              </p>
            )}
          </form>
        </div>

        <div className="footer-links-wrap">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="footer-col">
              <h3 className="footer-col-title">{col.title}</h3>
              <ul className="footer-col-list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="footer-copyright">
          © {CURRENT_YEAR} Nexora Inc. All rights reserved.
        </p>
        <div className="footer-legal">
          <a href="#features">Security</a>
          <a href="#pricing">Plans</a>
          <button
            type="button"
            className="footer-text-btn"
            onClick={() => onOpenModal({ mode: 'demo', plan: 'Enterprise' })}
          >
            Contact Sales
          </button>
        </div>
      </div>
    </footer>
  )
}
