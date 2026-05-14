'use client'

import { useState, useEffect } from 'react'

export function PrimaryNav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reels', href: '#reels' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <>
      <nav className={`primary-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          {/* Logo */}
          <div className="nav-logo">
            <a href="#top">BORDA</a>
          </div>

          {/* Desktop Links */}
          <div className="nav-links-desktop">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="nav-actions">
            <button className="nav-icon-btn" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
            </button>
            <button className="nav-icon-btn" aria-label="Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </button>
            <button 
              className="hamburger-btn"
              aria-label="Menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className={`hamburger ${menuOpen ? 'open' : ''}`}></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-content">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="mobile-menu-link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}

      <style jsx>{`
        .primary-nav {
          position: sticky;
          top: 0;
          z-index: 100;
          background-color: var(--color-canvas);
          border-bottom: 1px solid transparent;
          height: var(--nav-height);
          transition: all 0.3s ease;
        }

        .primary-nav.scrolled {
          border-bottom-color: var(--color-hairline-soft);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
          padding: 0 var(--space-xl);
          max-width: 1400px;
          margin: 0 auto;
        }

        .nav-logo a {
          font-family: var(--font-display);
          font-size: 20px;
          font-weight: 700;
          color: var(--color-ink);
          text-decoration: none;
          letter-spacing: 2px;
        }

        .nav-links-desktop {
          display: flex;
          gap: var(--space-xxl);
          align-items: center;
          flex: 1;
          justify-content: center;
        }

        .nav-link {
          font-size: 14px;
          color: var(--color-ink);
          text-decoration: none;
          font-weight: 500;
          position: relative;
          transition: color 0.3s ease;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background-color: var(--color-ink);
          transition: width 0.3s ease;
        }

        .nav-link:hover {
          color: var(--color-mute);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: var(--space-lg);
          margin-left: auto;
        }

        .nav-icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--color-ink);
          padding: var(--space-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.3s ease;
        }

        .nav-icon-btn:hover {
          color: var(--color-mute);
        }

        .hamburger-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: var(--space-sm);
        }

        .hamburger {
          display: flex;
          flex-direction: column;
          gap: 5px;
          width: 24px;
          height: 20px;
        }

        .hamburger::before,
        .hamburger::after,
        .hamburger {
          content: '';
          display: block;
          height: 2px;
          width: 100%;
          background-color: var(--color-ink);
          transition: all 0.3s ease;
        }

        .hamburger.open::before {
          transform: rotate(45deg) translateY(10px);
        }

        .hamburger.open::after {
          transform: rotate(-45deg) translateY(-8px);
        }

        .hamburger.open {
          background-color: transparent;
        }

        /* Mobile Menu */
        .mobile-menu {
          position: fixed;
          top: var(--nav-height);
          left: 0;
          right: 0;
          background-color: var(--color-canvas);
          border-bottom: 1px solid var(--color-hairline-soft);
          z-index: 99;
          animation: slide-down 0.3s ease;
        }

        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .mobile-menu-content {
          display: flex;
          flex-direction: column;
          padding: var(--space-lg);
          gap: var(--space-md);
        }

        .mobile-menu-link {
          font-size: 16px;
          color: var(--color-ink);
          text-decoration: none;
          font-weight: 500;
          padding: var(--space-sm) 0;
          border-bottom: 1px solid var(--color-hairline-soft);
        }

        .mobile-menu-link:last-child {
          border-bottom: none;
        }

        /* Responsive */
        @media (max-width: 1023px) {
          .nav-links-desktop {
            display: none;
          }

          .hamburger-btn {
            display: block;
          }

          .nav-container {
            padding: 0 var(--space-md);
          }
        }

        @media (max-width: 599px) {
          .nav-icon-btn {
            padding: 6px;
          }

          .nav-logo a {
            font-size: 16px;
          }
        }
      `}</style>
    </>
  )
}
