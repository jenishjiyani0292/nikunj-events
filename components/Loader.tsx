'use client'

interface LoaderProps {
  isLoading: boolean
}

export function Loader({ isLoading }: LoaderProps) {
  if (!isLoading) return null

  return (
    <div className="loader-overlay">
      <div className="loader-content">
        <h1 className="loader-title">BORDA EVENTS</h1>
        <div className="loader-progress">
          <div className="loader-progress-bar" />
        </div>
        <p className="loader-text">Loading Experience</p>
      </div>

      <style jsx>{`
        .loader-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: var(--color-canvas);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          animation: fade-out 0.5s ease 1.2s forwards;
        }

        .loader-content {
          text-align: center;
        }

        .loader-title {
          font-family: var(--font-display);
          font-size: clamp(32px, 8vw, 64px);
          font-weight: 400;
          letter-spacing: 4px;
          color: var(--color-ink);
          margin-bottom: 32px;
        }

        .loader-progress {
          width: 200px;
          height: 4px;
          background-color: var(--color-soft-cloud);
          border-radius: 2px;
          overflow: hidden;
          margin-bottom: 24px;
        }

        .loader-progress-bar {
          height: 100%;
          background-color: var(--color-primary);
          animation: progress-load 1.5s ease forwards;
          width: 0%;
        }

        @keyframes progress-load {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }

        .loader-text {
          font-size: 12px;
          color: var(--color-mute);
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        @keyframes fade-out {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
            pointer-events: none;
          }
        }
      `}</style>
    </div>
  )
}
