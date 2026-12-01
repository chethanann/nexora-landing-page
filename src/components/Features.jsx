import { FEATURES } from '../data/landingData'
import { FeatureIcon } from './Icons'

export default function Features() {
  return (
    <section id="features" className="section section-lavender">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Platform Capabilities</span>
          <h2 className="section-title">
            Everything your team needs to understand and act on product usage
          </h2>
          <p className="section-subtitle">
            Replace fragmented spreadsheets and brittle glue scripts with one unified
            system built for speed, clarity, and reliability.
          </p>
        </div>

        <div className="features-grid">
          {FEATURES.map((feature) => (
            <article key={feature.id} className="feature-card">
              <div className="feature-card-top">
                <div className="feature-icon-box">
                  <FeatureIcon name={feature.icon} />
                </div>
                <span className="feature-tag">{feature.tag}</span>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <div className="feature-footer">
                <span className="feature-stat">{feature.stat}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
