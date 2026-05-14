'use client'

interface ImageModalProps {
  image: {
    id: number
    src: string
    title: string
    category: string
  } | null
  onClose: () => void
}

export function ImageModal({ image, onClose }: ImageModalProps) {
  if (!image) return null

  const whatsappNumber = '1234567890'
  const whatsappText = `I'm interested in your event management services!`
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <img 
          src={image.src}
          alt={image.title}
          className="modal-image"
        />

        <div className="modal-info">
          <h2 className="modal-title">{image.title}</h2>
          <p className="modal-category">{image.category}</p>
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-primary"
          >
            Inquire on WhatsApp
          </a>
        </div>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: var(--space-lg);
          animation: fade-in 0.3s ease;
        }

        .modal-content {
          position: relative;
          background-color: var(--color-canvas);
          border-radius: var(--radius-lg);
          max-width: 600px;
          width: 100%;
          overflow: hidden;
          animation: slide-up 0.3s ease;
        }

        .modal-close {
          position: absolute;
          top: var(--space-lg);
          right: var(--space-lg);
          background-color: var(--color-canvas);
          border: 1px solid var(--color-hairline);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          cursor: pointer;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          transition: all 0.2s ease;
        }

        .modal-close:hover {
          background-color: var(--color-soft-cloud);
          border-color: var(--color-ink);
        }

        .modal-image {
          width: 100%;
          aspect-ratio: 1;
          object-fit: cover;
          display: block;
        }

        .modal-info {
          padding: var(--space-xl);
        }

        .modal-title {
          font-size: var(--text-heading-lg);
          color: var(--color-ink);
          margin-bottom: var(--space-sm);
        }

        .modal-category {
          color: var(--color-mute);
          font-size: var(--text-caption-sm);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: var(--space-xl);
        }

        @media (max-width: 599px) {
          .modal-overlay {
            padding: var(--space-md);
          }

          .modal-info {
            padding: var(--space-lg);
          }

          .modal-close {
            top: var(--space-md);
            right: var(--space-md);
            width: 36px;
            height: 36px;
          }
        }
      `}</style>
    </div>
  )
}
