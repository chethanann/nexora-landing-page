import { useState } from 'react'
import { PRICING_PLANS } from '../data/landingData'
import { ArrowRightIcon, CheckIcon } from './Icons'

export default function Pricing({ onOpenModal }) {
  const [annual, setAnnual] = useState(true)

  return (
    <section id="pricing" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Simple, Transparent Pricing</span>
          <h2 className="section-title">
            Plans that scale cleanly with your product
          </h2>
          <p className="section-subtitle">
            Start free for 14 days. Upgrade, downgrade, or cancel anytime with zero
            hidden platform fees.
          </p>

          <div className="billing-toggle" role="group" aria-label="Billing frequency">
            <button
              type="button"
              className={`billing-option ${!annual ? 'billing-option--active' : ''}`}
              aria-pressed={!annual}
              onClick={() => setAnnual(false)}
            >
              Monthly
            </button>
            <button
              type="button"
              className={`billing-option ${annual ? 'billing-option--active' : ''}`}
              aria-pressed={annual}
              onClick={() => setAnnual(true)}
            >
              Annual
              <span className="billing-discount">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="pricing-grid">
          {PRICING_PLANS.map((plan) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice
            return (
              <article
                key={plan.id}
                className={`pricing-card ${plan.popular ? 'pricing-card--popular' : ''}`}
              >
                {plan.badge && <span className="pricing-badge">{plan.badge}</span>}

                <div className="pricing-card-head">
                  <h3 className="pricing-name">{plan.name}</h3>
                  <p className="pricing-description">{plan.description}</p>
                </div>

                <div className="pricing-price-row">
                  <span className="pricing-currency">$</span>
                  <span className="pricing-amount">{price}</span>
                  <span className="pricing-unit">{plan.unit}</span>
                </div>
                <p className="pricing-billing-note">
                  {annual ? 'Billed annually per workspace' : 'Billed monthly per workspace'}
                </p>

                <button
                  type="button"
                  className={`btn btn-full ${
                    plan.popular ? 'btn-primary' : 'btn-secondary'
                  }`}
                  onClick={() =>
                    onOpenModal({
                      mode: 'trial',
                      plan: plan.name,
                      billing: annual ? 'Annual' : 'Monthly',
                    })
                  }
                >
                  {plan.cta}
                  <ArrowRightIcon size={15} />
                </button>

                <ul className="pricing-features">
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <span className="pricing-check">
                        <CheckIcon size={14} />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
