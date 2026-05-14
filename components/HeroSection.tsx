'use client'

export function HeroSection() {
  const scrollToGallery = () => {
    const gallery = document.getElementById('gallery')
    gallery?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero-section">
      <div 
        className="hero-background"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&h=800&fit=crop)'
        }}
      />
      <div className="hero-overlay" />
      
      <div className="hero-content">
        <h1 className="hero-title">Capture Your Moments</h1>
        <button 
          className="button button-outline-on-image"
          onClick={scrollToGallery}
        >
          View Gallery
        </button>
      </div>

      <style jsx>{`
        .hero-section {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          margin-top: var(--nav-height);
        }

        @media (max-width: 599px) {
          .hero-section {
            aspect-ratio: 4 / 3;
          }
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          z-index: 0;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            135deg,
            rgba(0, 0, 0, 0.5) 0%,
            rgba(0, 0, 0, 0.6) 100%
          );
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: var(--space-xl);
        }

        .hero-title {
          color: var(--color-on-primary);
          font-family: var(--font-display);
          font-size: clamp(32px, 6vw, 64px);
          font-weight: 400;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: var(--space-xl);
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        }

        @media (max-width: 599px) {
          .hero-content {
            padding: var(--space-lg);
          }

          .hero-title {
            margin-bottom: var(--space-lg);
          }
        }
      `}</style>
    </section>
  )
}
