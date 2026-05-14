'use client'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Column */}
            <div className="footer-column">
              <h3 className="footer-title">Borda Events</h3>
              <p className="footer-description">
                Professional event management and planning services for unforgettable celebrations and corporate events.
              </p>
            </div>

            {/* Services Column */}
            <div className="footer-column">
              <h4 className="footer-column-title">Services</h4>
              <ul className="footer-links">
                <li><a href="#services">Wedding Planning</a></li>
                <li><a href="#services">Corporate Events</a></li>
                <li><a href="#services">Birthday Parties</a></li>
                <li><a href="#services">Entertainment</a></li>
              </ul>
            </div>

            {/* Company Column */}
            <div className="footer-column">
              <h4 className="footer-column-title">Company</h4>
              <ul className="footer-links">
                <li><a href="#about">About Us</a></li>
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#reels">Reels</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            {/* Contact Column */}
            <div className="footer-column">
              <h4 className="footer-column-title">Contact</h4>
              <ul className="footer-links">
                <li><a href="tel:+1234567890">+1 (234) 567-890</a></li>
                <li><a href="mailto:info@bordaevents.com">info@bordaevents.com</a></li>
                <li>
                  <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p className="footer-copyright">
              © {currentYear} Borda Events. All rights reserved.
            </p>
            <div className="footer-legal">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#cookies">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background-color: var(--color-ink);
          color: var(--color-on-primary);
          margin-top: var(--space-section);
        }

        .footer-content {
          padding: var(--space-section) 0;
        }

        @media (max-width: 599px) {
          .footer-content {
            padding: var(--space-xxl) 0;
          }
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-xxl);
        }

        @media (max-width: 1023px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 599px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
        }

        .footer-column {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        .footer-title {
          font-family: var(--font-display);
          font-size: 24px;
          font-weight: 700;
          letter-spacing: 1px;
          color: var(--color-on-primary);
          margin: 0;
        }

        .footer-description {
          font-size: 14px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.7);
          margin: 0;
        }

        .footer-column-title {
          font-weight: 700;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: var(--color-on-primary);
          margin: 0;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        .footer-links li a {
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          font-size: 14px;
          transition: color 0.3s ease;
        }

        .footer-links li a:hover {
          color: var(--color-on-primary);
        }

        .footer-bottom {
          background-color: rgba(0, 0, 0, 0.2);
          padding: var(--space-lg) 0;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .footer-bottom-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: var(--space-xl);
        }

        .footer-copyright {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.6);
          margin: 0;
        }

        .footer-legal {
          display: flex;
          gap: var(--space-xl);
          align-items: center;
        }

        .footer-legal a {
          color: rgba(255, 255, 255, 0.6);
          text-decoration: none;
          font-size: 12px;
          transition: color 0.3s ease;
        }

        .footer-legal a:hover {
          color: var(--color-on-primary);
        }

        @media (max-width: 599px) {
          .footer-bottom-content {
            flex-direction: column;
            gap: var(--space-lg);
          }

          .footer-legal {
            gap: var(--space-lg);
            flex-wrap: wrap;
            justify-content: center;
          }
        }
      `}</style>
    </footer>
  )
}
