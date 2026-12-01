import { useState } from 'react'
import { SHOWCASE_TABS } from '../data/landingData'
import { ArrowRightIcon, CheckIcon } from './Icons'

function ShowcasePreview({ tab }) {
  const { preview, id } = tab

  return (
    <div className="showcase-preview-card">
      <div className="showcase-preview-header">
        <span className="showcase-preview-title">{preview.header}</span>
        <span className="showcase-preview-badge">{preview.badge}</span>
      </div>

      {id === 'analytics' && (
        <div className="funnel-list">
          {preview.bars.map((bar) => (
            <div key={bar.label} className="funnel-row">
              <div className="funnel-row-meta">
                <span>{bar.label}</span>
                <strong>
                  {bar.count} <span>({bar.pct}%)</span>
                </strong>
              </div>
              <div className="funnel-track">
                <div className="funnel-fill" style={{ width: `${bar.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {id === 'automation' && (
        <div className="workflow-steps">
          {preview.steps.map((step, index) => (
            <div key={step.title} className="workflow-node-wrap">
              <div className="workflow-node">
                <span className="workflow-kind">{step.kind}</span>
                <strong className="workflow-node-title">{step.title}</strong>
                <span className="workflow-node-meta">{step.meta}</span>
              </div>
              {index < preview.steps.length - 1 && (
                <div className="workflow-connector" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      )}

      {id === 'pulse' && (
        <div className="pulse-list">
          {preview.accounts.map((account) => (
            <div key={account.name} className="pulse-row">
              <div>
                <strong className="pulse-name">{account.name}</strong>
                <p className="pulse-plan">{account.plan}</p>
              </div>
              <div className="pulse-right">
                <span
                  className={`pulse-status ${
                    account.score >= 80 ? 'pulse-status--good' : 'pulse-status--warn'
                  }`}
                >
                  {account.status}
                </span>
                <span className="pulse-score">{account.score}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="showcase-insight">
        <span className="insight-pill">AI Insight</span>
        <p>{preview.insight}</p>
      </div>
    </div>
  )
}

export default function ProductShowcase({ onOpenModal }) {
  const [activeId, setActiveId] = useState(SHOWCASE_TABS[0].id)
  const activeTab =
    SHOWCASE_TABS.find((tab) => tab.id === activeId) ?? SHOWCASE_TABS[0]

  return (
    <section id="showcase" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Product Showcase</span>
          <h2 className="section-title">
            One workspace from first click to enterprise renewal
          </h2>
          <p className="section-subtitle">
            Switch between live product analytics, visual automation, and account health
            without ever leaving context.
          </p>
        </div>

        <div className="showcase-tabs" role="tablist" aria-label="Nexora product views">
          {SHOWCASE_TABS.map((tab) => {
            const selected = tab.id === activeTab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                className={`showcase-tab ${selected ? 'showcase-tab--active' : ''}`}
                onClick={() => setActiveId(tab.id)}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div
          id={`panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab.id}`}
          className="showcase-panel"
        >
          <div className="showcase-copy">
            <span className="showcase-eyebrow">{activeTab.eyebrow}</span>
            <h3 className="showcase-title">{activeTab.title}</h3>
            <p className="showcase-description">{activeTab.description}</p>
            <ul className="showcase-bullets">
              {activeTab.bullets.map((bullet) => (
                <li key={bullet}>
                  <span className="bullet-icon">
                    <CheckIcon size={14} />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="showcase-cta-wrap">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onOpenModal({ mode: 'demo', plan: 'Growth' })}
              >
                Book a Live Walkthrough
                <ArrowRightIcon size={16} />
              </button>
            </div>
          </div>

          <ShowcasePreview tab={activeTab} />
        </div>
      </div>
    </section>
  )
}
