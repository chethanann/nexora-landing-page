import { useEffect, useState } from 'react'
import { ArrowRightIcon, CheckIcon, CloseIcon, NexoraLogo } from './Icons'

const MODE_COPY = {
  trial: {
    title: 'Start your 14-day free trial',
    subtitle: 'Spin up your Nexora workspace in seconds—no credit card required.',
    cta: 'Create Workspace',
    successTitle: 'Your Nexora workspace is ready!',
    successDetail:
      'We sent an instant activation link to your inbox so your team can connect events right away.',
  },
  demo: {
    title: 'Schedule a live walkthrough',
    subtitle: 'See how high-velocity product teams automate onboarding and expansion.',
    cta: 'Request Demo',
    successTitle: 'Demo request confirmed!',
    successDetail:
      'A Nexora solutions specialist will reach out within 2 business hours with calendar times.',
  },
  signin: {
    title: 'Sign in to Nexora',
    subtitle: 'Enter your work email to receive a one-click magic sign-in link.',
    cta: 'Send Magic Link',
    successTitle: 'Magic link on the way!',
    successDetail:
      'Check your inbox to continue straight into your Nexora workspace.',
  },
}

export default function GetStartedModal({ modalState, onClose, onSwitchMode }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [workspace, setWorkspace] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const copy = MODE_COPY[modalState.mode] ?? MODE_COPY.trial

  const handleModeChange = (nextMode) => {
    setSubmitted(false)
    setError('')
    onSwitchMode(nextMode)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const cleanEmail = email.trim()
    if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setError('Please enter a valid work email address.')
      return
    }
    if (modalState.mode !== 'signin' && !name.trim()) {
      setError('Please enter your full name.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="nexora-modal-title"
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          <CloseIcon size={18} />
        </button>

        <div className="modal-brand">
          <NexoraLogo />
          {modalState.plan && modalState.mode === 'trial' && (
            <span className="modal-plan-chip">
              {modalState.plan} Plan
              {modalState.billing ? ` · ${modalState.billing}` : ''}
            </span>
          )}
        </div>

        <div className="modal-mode-tabs" role="tablist" aria-label="Account action">
          <button
            type="button"
            role="tab"
            aria-selected={modalState.mode === 'trial'}
            className={`modal-mode-tab ${
              modalState.mode === 'trial' ? 'modal-mode-tab--active' : ''
            }`}
            onClick={() => handleModeChange('trial')}
          >
            Free Trial
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={modalState.mode === 'demo'}
            className={`modal-mode-tab ${
              modalState.mode === 'demo' ? 'modal-mode-tab--active' : ''
            }`}
            onClick={() => handleModeChange('demo')}
          >
            Book Demo
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={modalState.mode === 'signin'}
            className={`modal-mode-tab ${
              modalState.mode === 'signin' ? 'modal-mode-tab--active' : ''
            }`}
            onClick={() => handleModeChange('signin')}
          >
            Sign In
          </button>
        </div>

        {submitted ? (
          <div className="modal-success">
            <div className="modal-success-icon">
              <CheckIcon size={24} />
            </div>
            <h3 id="nexora-modal-title" className="modal-title">
              {copy.successTitle}
            </h3>
            <p className="modal-subtitle">
              {copy.successDetail} ({email})
            </p>
            <button type="button" className="btn btn-primary btn-full" onClick={onClose}>
              Back to Nexora
            </button>
          </div>
        ) : (
          <>
            <h3 id="nexora-modal-title" className="modal-title">
              {copy.title}
            </h3>
            <p className="modal-subtitle">{copy.subtitle}</p>

            <form className="modal-form" onSubmit={handleSubmit} noValidate>
              {modalState.mode !== 'signin' && (
                <div className="form-field">
                  <label htmlFor="modal-name">Full name</label>
                  <input
                    id="modal-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    autoComplete="name"
                  />
                </div>
              )}

              <div className="form-field">
                <label htmlFor="modal-email">Work email</label>
                <input
                  id="modal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  autoComplete="email"
                />
              </div>

              {modalState.mode !== 'signin' && (
                <div className="form-field">
                  <label htmlFor="modal-workspace">Company or workspace name</label>
                  <input
                    id="modal-workspace"
                    type="text"
                    value={workspace}
                    onChange={(e) => setWorkspace(e.target.value)}
                    placeholder="Acme Corp"
                    autoComplete="organization"
                  />
                </div>
              )}

              {error && <p className="form-error">{error}</p>}

              <button type="submit" className="btn btn-primary btn-full">
                {copy.cta}
                <ArrowRightIcon size={16} />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
