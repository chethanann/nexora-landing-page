import { useMemo, useState } from 'react'
import { HERO_METRICS_BY_RANGE, TRUSTED_COMPANIES } from '../data/landingData'
import { ArrowRightIcon, CheckIcon, SparklesIcon } from './Icons'

const TIME_RANGES = ['7D', '30D', '90D']

function buildSmoothChartPaths(points) {
  const width = 460
  const height = 136
  const padX = 16
  const padY = 14
  const usableW = width - padX * 2
  const usableH = height - padY * 2

  const coords = points.map((value, index) => {
    const x = padX + (index / (points.length - 1)) * usableW
    const y = padY + usableH - (value / 100) * usableH
    return { x, y }
  })

  const linePath = coords
    .map((pt, i) => {
      if (i === 0) return `M ${pt.x} ${pt.y}`
      const prev = coords[i - 1]
      const midX = (prev.x + pt.x) / 2
      return `C ${midX} ${prev.y}, ${midX} ${pt.y}, ${pt.x} ${pt.y}`
    })
    .join(' ')

  const last = coords[coords.length - 1]
  const first = coords[0]
  const areaPath = `${linePath} L ${last.x} ${height} L ${first.x} ${height} Z`

  return { linePath, areaPath, coords }
}

export default function Hero({ onOpenModal }) {
  const [range, setRange] = useState('30D')
  const metrics = HERO_METRICS_BY_RANGE[range]

  const { linePath, areaPath, coords } = useMemo(
    () => buildSmoothChartPaths(metrics.chartPoints),
    [metrics.chartPoints]
  )

  return (
    <section id="top" className="hero-section">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="container hero-container">
        <div className="hero-copy">
          <a href="#showcase" className="hero-badge">
            <span className="hero-badge-icon">
              <SparklesIcon size={14} />
            </span>
            <span>Nexora 2.4 is live — AI Predictive Health Radar</span>
            <ArrowRightIcon size={14} />
          </a>

          <h1 className="hero-title">
            Turn product signals into{' '}
            <span className="hero-title-accent">predictable growth.</span>
          </h1>

          <p className="hero-subtitle">
            Nexora unifies real-time product telemetry, automated customer playbooks,
            and revenue intelligence in one calm workspace—built for modern SaaS teams.
          </p>

          <div className="hero-ctas">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => onOpenModal({ mode: 'trial', plan: 'Growth' })}
            >
              Get Started Free
              <ArrowRightIcon size={17} />
            </button>
            <a href="#showcase" className="btn btn-secondary btn-lg">
              Explore Product Tour
            </a>
          </div>

          <ul className="hero-trust-points">
            <li>
              <CheckIcon size={15} />
              <span>14-day Pro trial</span>
            </li>
            <li>
              <CheckIcon size={15} />
              <span>No credit card required</span>
            </li>
            <li>
              <CheckIcon size={15} />
              <span>Setup in under 5 minutes</span>
            </li>
          </ul>
        </div>

        <div className="hero-visual">
          <div className="dashboard-frame" aria-label="Nexora interactive dashboard preview">
            <div className="dashboard-topbar">
              <div className="dashboard-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="dashboard-address">app.nexora.io/overview</div>
              <div className="dashboard-range-group" role="group" aria-label="Timeframe">
                {TIME_RANGES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`range-pill ${range === item ? 'range-pill--active' : ''}`}
                    onClick={() => setRange(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="dashboard-body">
              <aside className="dashboard-sidebar" aria-hidden="true">
                <div className="sidebar-item sidebar-item--active">Overview</div>
                <div className="sidebar-item">Playbooks</div>
                <div className="sidebar-item">Accounts</div>
                <div className="sidebar-item">Funnels</div>
                <div className="sidebar-status">
                  <span className="status-dot" />
                  Stream healthy
                </div>
              </aside>

              <div className="dashboard-main">
                <div className="dashboard-kpis">
                  {metrics.kpis.map((kpi) => (
                    <div key={kpi.label} className="kpi-card">
                      <span className="kpi-label">{kpi.label}</span>
                      <div className="kpi-row">
                        <strong className="kpi-value">{kpi.value}</strong>
                        <span className="kpi-delta">{kpi.delta}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="dashboard-chart-card">
                  <div className="chart-header">
                    <div>
                      <span className="chart-title">Expansion Velocity</span>
                      <p className="chart-subtitle">{metrics.summaryLabel}</p>
                    </div>
                    <div className="chart-total">
                      <span>Pipeline influenced</span>
                      <strong>{metrics.pipelineValue}</strong>
                    </div>
                  </div>

                  <div className="chart-svg-wrap">
                    <svg
                      viewBox="0 0 460 136"
                      className="chart-svg"
                      role="img"
                      aria-label={`Expansion velocity trend over ${metrics.summaryLabel}`}
                    >
                      <defs>
                        <linearGradient id="nexora-area" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.28" />
                          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.01" />
                        </linearGradient>
                      </defs>
                      <line x1="16" y1="36" x2="444" y2="36" className="chart-gridline" />
                      <line x1="16" y1="76" x2="444" y2="76" className="chart-gridline" />
                      <line x1="16" y1="116" x2="444" y2="116" className="chart-gridline" />
                      <path d={areaPath} fill="url(#nexora-area)" />
                      <path d={linePath} fill="none" className="chart-line" />
                      {coords.map((pt, idx) => (
                        <circle
                          key={metrics.chartLabels[idx]}
                          cx={pt.x}
                          cy={pt.y}
                          r={idx === coords.length - 1 ? 5 : 3.5}
                          className={
                            idx === coords.length - 1
                              ? 'chart-point chart-point--latest'
                              : 'chart-point'
                          }
                        />
                      ))}
                    </svg>
                    <div className="chart-x-labels" aria-hidden="true">
                      {metrics.chartLabels.map((label) => (
                        <span key={label}>{label}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="dashboard-feed">
                  <div className="feed-item">
                    <span className="feed-dot feed-dot--purple" />
                    <span className="feed-text">
                      <strong>Veloce Labs</strong> triggered <em>Seat Limit Expansion</em>
                    </span>
                    <span className="feed-time">Just now</span>
                  </div>
                  <div className="feed-item">
                    <span className="feed-dot feed-dot--green" />
                    <span className="feed-text">
                      <strong>Health Radar</strong> promoted 14 accounts to <em>Ready</em>
                    </span>
                    <span className="feed-time">4m ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="floating-chip floating-chip--top" aria-hidden="true">
            <span className="floating-chip-dot" />
            <span>+34% faster onboarding</span>
          </div>
          <div className="floating-chip floating-chip--bottom" aria-hidden="true">
            <span>AI Signal</span>
            <strong>98.4% confidence</strong>
          </div>
        </div>

        <div className="trusted-strip">
          <p className="trusted-label">Trusted by product-led teams around the world</p>
          <ul className="trusted-logos" aria-label="Customer companies">
            {TRUSTED_COMPANIES.map((company) => (
              <li key={company} className="trusted-logo-item">
                {company}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
