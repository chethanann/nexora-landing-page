import { ArrowRightIcon } from './Icons'

export default function FinalCta({ onOpenModal }) {
  return (
    <section id="cta" className="section cta-section">
      <div className="container">
        <div className="cta-banner">
          <div className="cta-glow" aria-hidden="true" />
          <span className="cta-eyebrow">Ready to launch</span>
          <h2 className="cta-title">
            Give your product team clarity—starting today.
          </h2>
          <p className="cta-subtitle">
            Join 1,200+ fast-moving SaaS companies turning raw product events into
            measurable retention and expansion with Nexora.
          </p>
          <div className="cta-actions">
            <button
              type="button"
              className="btn btn-white btn-lg"
              onClick={() => onOpenModal({ mode: 'trial', plan: 'Growth' })}
            >
              Start Your 14-Day Free Trial
              <ArrowRightIcon size={16} />
            </button>
            <button
              type="button"
              className="btn btn-outline-light btn-lg"
              onClick={() => onOpenModal({ mode: 'demo', plan: 'Enterprise' })}
            >
              Schedule a Demo
            </button>
          </div>
          <p className="cta-footnote">
            Instant workspace setup · Cancel anytime · Dedicated migration help
          </p>
        </div>
      </div>
    </section>
  )
}
