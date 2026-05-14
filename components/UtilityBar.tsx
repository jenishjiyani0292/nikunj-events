'use client'

export function UtilityBar() {
  return (
    <div className="utility-bar">
      <div className="container flex justify-end items-center gap-md text-xs">
        <a href="#" className="hover:underline">Find a Store</a>
        <span className="text-color-mute">•</span>
        <a href="#" className="hover:underline">Help</a>
        <span className="text-color-mute">•</span>
        <a href="#" className="hover:underline">Join Us</a>
        <span className="text-color-mute">•</span>
        <a href="#" className="hover:underline">Sign In</a>
      </div>

      <style jsx>{`
        .utility-bar {
          background-color: var(--color-soft-cloud);
          height: var(--utility-bar-height);
          border-bottom: 1px solid var(--color-hairline-soft);
          display: flex;
          align-items: center;
        }

        .utility-bar a {
          color: var(--color-ink);
          text-decoration: none;
          font-size: 12px;
          transition: all 0.2s ease;
        }

        .utility-bar a:hover {
          color: var(--color-mute);
        }

        @media (max-width: 599px) {
          .utility-bar {
            display: none;
          }
        }
      `}</style>
    </div>
  )
}
