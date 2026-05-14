'use client'

import { useState } from 'react'

interface Reel {
  id: number
  reelUrl: string
  thumbnail: string
  title: string
}

interface VideoReelSectionProps {
  initialReels: Reel[]
  isAdmin?: boolean
}

export function VideoReelSection({ initialReels, isAdmin = false }: VideoReelSectionProps) {
  const [reels, setReels] = useState<Reel[]>(initialReels)
  const [showAddModal, setShowAddModal] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    reelUrl: '',
    thumbnail: ''
  })

  const handleAddReel = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.title.trim() || !formData.reelUrl.trim()) {
      alert('Please fill in required fields')
      return
    }

    const newReel: Reel = {
      id: Math.max(0, ...reels.map(r => r.id)) + 1,
      reelUrl: formData.reelUrl,
      thumbnail: formData.thumbnail || 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=400&fit=crop',
      title: formData.title
    }

    setReels([...reels, newReel])
    setFormData({ title: '', reelUrl: '', thumbnail: '' })
    setShowAddModal(false)
  }

  return (
    <>
      <section id="reels" className="reels-section section">
        <div className="container">
          <div className="reels-header">
            <h2 className="reels-title">Event Reels</h2>
            {isAdmin && (
              <button 
                className="button button-primary button-small"
                onClick={() => setShowAddModal(true)}
              >
                + Add Reel
              </button>
            )}
          </div>

          {reels.length === 0 ? (
            <div className="reels-empty">
              <p>No reels added yet.</p>
            </div>
          ) : (
            <div className="reels-scroll">
              {reels.map(reel => (
                <a
                  key={reel.id}
                  href={reel.reelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reel-card"
                >
                  <div className="reel-image">
                    <img 
                      src={reel.thumbnail}
                      alt={reel.title}
                      loading="lazy"
                    />
                    <div className="reel-overlay">
                      <button className="reel-play-btn" aria-label="Play">
                        ▶
                      </button>
                    </div>
                    <span className="reel-badge">Reel</span>
                  </div>
                  <div className="reel-info">
                    <h3 className="reel-title">{reel.title}</h3>
                    <span className="reel-action">Watch on Instagram</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Add Reel Modal */}
      {showAddModal && (
        <div className="modal-overlay-admin" onClick={() => setShowAddModal(false)}>
          <div className="modal-content-admin" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-admin">
              <h2>Add New Reel</h2>
              <button 
                className="modal-close-admin"
                onClick={() => setShowAddModal(false)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddReel} className="modal-form">
              <div className="form-group">
                <label htmlFor="title">Reel Title *</label>
                <input
                  id="title"
                  type="text"
                  placeholder="Enter reel title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="reelUrl">Instagram Reel URL *</label>
                <input
                  id="reelUrl"
                  type="url"
                  placeholder="https://instagram.com/p/..."
                  value={formData.reelUrl}
                  onChange={(e) => setFormData({ ...formData, reelUrl: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="thumbnail">Thumbnail URL (Optional)</label>
                <input
                  id="thumbnail"
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  value={formData.thumbnail}
                  onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                />
              </div>

              {formData.thumbnail && (
                <div className="thumbnail-preview">
                  <img src={formData.thumbnail} alt="Preview" />
                </div>
              )}

              <div className="form-actions">
                <button type="submit" className="button button-primary">
                  Add Reel
                </button>
                <button 
                  type="button"
                  className="button button-secondary"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .reels-section {
          background-color: var(--color-canvas);
        }

        .reels-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-xxl);
        }

        .reels-title {
          font-size: clamp(28px, 5vw, 40px);
          margin: 0;
        }

        .reels-scroll {
          display: flex;
          gap: var(--space-lg);
          overflow-x: auto;
          padding: var(--space-md) 0;
          -webkit-overflow-scrolling: touch;
        }

        .reel-card {
          flex: 0 0 280px;
          text-decoration: none;
          color: var(--color-ink);
          transition: transform 0.3s ease;
        }

        .reel-card:hover {
          transform: translateY(-8px);
        }

        @media (max-width: 599px) {
          .reel-card {
            flex: 0 0 240px;
          }
        }

        .reel-image {
          position: relative;
          aspect-ratio: 9 / 16;
          overflow: hidden;
          border-radius: var(--radius-md);
          background-color: var(--color-soft-cloud);
          margin-bottom: var(--space-lg);
        }

        .reel-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .reel-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .reel-card:hover .reel-overlay {
          opacity: 1;
        }

        .reel-play-btn {
          background-color: var(--color-on-primary);
          border: none;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          cursor: pointer;
          transition: transform 0.3s ease;
          color: var(--color-primary);
        }

        .reel-card:hover .reel-play-btn {
          transform: scale(1.1);
        }

        .reel-badge {
          position: absolute;
          top: var(--space-lg);
          right: var(--space-lg);
          background-color: var(--color-primary);
          color: var(--color-on-primary);
          padding: 4px 12px;
          border-radius: var(--radius-full);
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .reel-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .reel-title {
          font-size: 14px;
          font-weight: 600;
          margin: 0;
          color: var(--color-ink);
        }

        .reel-action {
          font-size: 12px;
          color: var(--color-mute);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .reels-empty {
          text-align: center;
          padding: var(--space-xxl);
          color: var(--color-mute);
        }

        /* Modal Styles */
        .modal-overlay-admin {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1001;
          padding: var(--space-lg);
          animation: fade-in 0.3s ease;
        }

        .modal-content-admin {
          background-color: var(--color-canvas);
          border-radius: var(--radius-lg);
          max-width: 500px;
          width: 100%;
          animation: slide-up 0.3s ease;
        }

        .modal-header-admin {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--space-xl);
          border-bottom: 1px solid var(--color-hairline-soft);
        }

        .modal-header-admin h2 {
          margin: 0;
          font-size: 20px;
        }

        .modal-close-admin {
          background: none;
          border: none;
          font-size: 24px;
          cursor: pointer;
          color: var(--color-ink);
          padding: 0;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-form {
          padding: var(--space-xl);
        }

        .form-group {
          margin-bottom: var(--space-xl);
        }

        .form-group label {
          display: block;
          font-weight: 600;
          font-size: 14px;
          margin-bottom: var(--space-sm);
          color: var(--color-ink);
        }

        .form-group input {
          width: 100%;
          padding: var(--space-md) var(--space-lg);
          border: 1px solid var(--color-hairline);
          border-radius: var(--radius-md);
          font-size: 14px;
          font-family: var(--font-body);
          transition: border-color 0.2s ease;
        }

        .form-group input:focus {
          outline: none;
          border-color: var(--color-ink);
        }

        .thumbnail-preview {
          margin-bottom: var(--space-xl);
          border-radius: var(--radius-md);
          overflow: hidden;
          aspect-ratio: 9 / 16;
          max-height: 300px;
        }

        .thumbnail-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .form-actions {
          display: flex;
          gap: var(--space-lg);
        }

        .form-actions button {
          flex: 1;
        }

        @media (max-width: 599px) {
          .reels-header {
            flex-direction: column;
            align-items: flex-start;
            gap: var(--space-lg);
          }

          .modal-overlay-admin {
            padding: var(--space-md);
          }
        }
      `}</style>
    </>
  )
}
