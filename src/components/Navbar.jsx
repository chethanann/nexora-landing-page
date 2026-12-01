import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../data/landingData'
import { ArrowRightIcon, MenuIcon, NexoraLogo } from './Icons'

export default function Navbar({ onOpenModal }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const handleNavClick = () => {
    setMenuOpen(false)
  }

  return (
    <header className={`navbar-header ${scrolled ? 'navbar-header--scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#top"
          className="navbar-logo-link"
          aria-label="Nexora home"
          onClick={handleNavClick}
        >
          <NexoraLogo />
        </a>

        <nav className="navbar-nav" aria-label="Primary navigation">
          <ul className="navbar-links">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="navbar-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onOpenModal({ mode: 'signin' })}
          >
            Sign In
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onOpenModal({ mode: 'trial', plan: 'Growth' })}
          >
            Get Started
            <ArrowRightIcon size={15} />
          </button>
        </div>

        <button
          type="button"
          className="navbar-mobile-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`}
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation" className="container mobile-drawer-inner">
          <ul className="mobile-drawer-links">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="mobile-drawer-link"
                  onClick={handleNavClick}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mobile-drawer-actions">
            <button
              type="button"
              className="btn btn-secondary btn-full"
              onClick={() => {
                setMenuOpen(false)
                onOpenModal({ mode: 'signin' })
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={() => {
                setMenuOpen(false)
                onOpenModal({ mode: 'trial', plan: 'Growth' })
              }}
            >
              Get Started Free
              <ArrowRightIcon size={15} />
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
