'use client'

import { useState } from 'react'
import { ImageModal } from './ImageModal'

interface GalleryImage {
  id: number
  src: string
  title: string
  category: string
}

interface ImageGalleryProps {
  images: GalleryImage[]
}

export function ImageGallery({ images }: ImageGalleryProps) {
  const [filter, setFilter] = useState('All')
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)

  const categories = ['All', 'Wedding', 'Corporate', 'Birthday', 'Entertainment']

  const filteredImages = filter === 'All' 
    ? images 
    : images.filter(img => img.category === filter)

  const whatsappNumber = '1234567890'
  const whatsappText = `I'm interested in your event management services!`
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`

  return (
    <>
      <section id="gallery" className="gallery-section section">
        <div className="container">
          <h2 className="gallery-title">Event Gallery</h2>

          {/* Filter Chips */}
          <div className="gallery-filters">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-chip ${filter === category ? 'active' : ''}`}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="gallery-grid">
            {filteredImages.map(image => (
              <div key={image.id} className="gallery-card">
                <div 
                  className="gallery-image"
                  onClick={() => setSelectedImage(image)}
                  role="button"
                  tabIndex={0}
                >
                  <img 
                    src={image.src}
                    alt={image.title}
                    loading="lazy"
                  />
                  <div className="gallery-overlay">
                    <span className="view-text">View</span>
                  </div>
                </div>
                <div className="gallery-info">
                  <h3 className="gallery-card-title">{image.title}</h3>
                  <p className="gallery-card-category">{image.category}</p>
                  <a 
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button-secondary button-small"
                  >
                    Inquire
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />

      <style jsx>{`
        .gallery-section {
          background-color: var(--color-canvas);
        }

        .gallery-title {
          text-align: center;
          margin-bottom: var(--space-xxl);
          font-size: clamp(28px, 5vw, 40px);
        }

        .gallery-filters {
          display: flex;
          justify-content: center;
          gap: var(--space-lg);
          flex-wrap: wrap;
          margin-bottom: var(--space-xxl);
          overflow-x: auto;
          padding: var(--space-md) 0;
        }

        .filter-chip {
          padding: 8px 18px;
          border: 1px solid var(--color-hairline);
          background-color: var(--color-canvas);
          color: var(--color-ink);
          border-radius: var(--radius-full);
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .filter-chip:hover {
          border-color: var(--color-ink);
          background-color: var(--color-soft-cloud);
        }

        .filter-chip.active {
          background-color: var(--color-primary);
          color: var(--color-on-primary);
          border-color: var(--color-primary);
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-xl);
        }

        @media (max-width: 1023px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 599px) {
          .gallery-grid {
            grid-template-columns: 1fr;
          }

          .gallery-filters {
            padding: var(--space-sm) 0;
            gap: var(--space-md);
          }
        }

        .gallery-card {
          cursor: pointer;
        }

        .gallery-image {
          position: relative;
          aspect-ratio: 1;
          overflow: hidden;
          border-radius: var(--radius-md);
          margin-bottom: var(--space-lg);
          cursor: pointer;
        }

        .gallery-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .gallery-image:hover img {
          transform: scale(1.05);
        }

        .gallery-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
          border-radius: var(--radius-md);
        }

        .gallery-image:hover .gallery-overlay {
          opacity: 1;
        }

        .view-text {
          color: var(--color-on-primary);
          font-size: 16px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .gallery-info {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .gallery-card-title {
          font-size: 16px;
          color: var(--color-ink);
          font-weight: 600;
          margin: 0;
        }

        .gallery-card-category {
          font-size: 12px;
          color: var(--color-mute);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin: 0;
        }
      `}</style>
    </>
  )
}
