'use client'

import { useEffect, useState } from 'react'

export function Floating3DObjects() {
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 768)
    }
    checkDesktop()
    window.addEventListener('resize', checkDesktop)
    return () => window.removeEventListener('resize', checkDesktop)
  }, [])

  if (!isDesktop) return null

  const confettiColors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7']

  return (
    <div className="floating-container">
      {confettiColors.map((color, i) => (
        <div
          key={i}
          className="confetti"
          style={{
            '--delay': `${i * 0.3}s`,
            '--color': color,
          } as React.CSSProperties}
        />
      ))}

      <style jsx>{`
        .floating-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          pointer-events: none;
          overflow: hidden;
        }

        @keyframes confetti-float {
          0% {
            opacity: 0.6;
            transform: translateY(100vh) translateX(0);
          }
          100% {
            opacity: 0;
            transform: translateY(-100vh) translateX(100px);
          }
        }

        .confetti {
          position: absolute;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: var(--color);
          animation: confetti-float 8s linear infinite;
          animation-delay: var(--delay);
          left: ${Math.random() * 100}%;
        }

        .confetti:nth-child(1) { left: 10%; }
        .confetti:nth-child(2) { left: 25%; }
        .confetti:nth-child(3) { left: 50%; }
        .confetti:nth-child(4) { left: 70%; }
        .confetti:nth-child(5) { left: 85%; }

        @media (max-width: 767px) {
          .floating-container {
            display: none;
          }
        }
      `}</style>
    </div>
  )
}
