'use client'

import { useState, useEffect } from 'react'
import { Floating3DObjects } from '@/components/Floating3DObjects'
import { Loader } from '@/components/Loader'
import { UtilityBar } from '@/components/UtilityBar'
import { PrimaryNav } from '@/components/PrimaryNav'
import { HeroSection } from '@/components/HeroSection'
import { ImageGallery } from '@/components/ImageGallery'
import { VideoReelSection } from '@/components/VideoReelSection'
import { Footer } from '@/components/Footer'

// Sample gallery images
const GALLERY_IMAGES = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=500&h=500&fit=crop',
    title: 'Elegant Wedding Reception',
    category: 'Wedding'
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=500&fit=crop',
    title: 'Corporate Gala Dinner',
    category: 'Corporate'
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=500&h=500&fit=crop',
    title: 'Birthday Celebration',
    category: 'Birthday'
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=500&fit=crop',
    title: 'Live Entertainment Show',
    category: 'Entertainment'
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=500&h=500&fit=crop',
    title: 'Destination Wedding',
    category: 'Wedding'
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&h=500&fit=crop',
    title: 'Product Launch Event',
    category: 'Corporate'
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=500&h=500&fit=crop',
    title: 'Kids Birthday Party',
    category: 'Birthday'
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1531209614143-7f2b26226a1d?w=500&h=500&fit=crop',
    title: 'Concert & Festival',
    category: 'Entertainment'
  }
]

// Sample reels
const INITIAL_REELS = [
  {
    id: 1,
    reelUrl: 'https://instagram.com/p/ABC123',
    thumbnail: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=400&fit=crop',
    title: 'Wedding Dance'
  },
  {
    id: 2,
    reelUrl: 'https://instagram.com/p/DEF456',
    thumbnail: 'https://images.unsplash.com/photo-1516690741778-ef55edc41d97?w=300&h=400&fit=crop',
    title: 'Corporate Event'
  },
  {
    id: 3,
    reelUrl: 'https://instagram.com/p/GHI789',
    thumbnail: 'https://images.unsplash.com/photo-1514416286981-7a88fb881ce5?w=300&h=400&fit=crop',
    title: 'Live Performance'
  }
]

interface StatsItem {
  number: string
  label: string
}

function StatsSection() {
  const stats: StatsItem[] = [
    { number: '500+', label: 'Events Managed' },
    { number: '300+', label: 'Happy Clients' },
    { number: '50+', label: 'Venues' },
    { number: '10+', label: 'Years Experience' }
  ]

  return (
    <section className="stats-section section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .stats-section {
          background-color: var(--color-soft-cloud);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-xxl);
        }

        @media (max-width: 1023px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: var(--space-xl);
          }
        }

        @media (max-width: 599px) {
          .stats-grid {
            grid-template-columns: 1fr;
            gap: var(--space-lg);
          }
        }

        .stat-card {
          text-align: center;
          padding: var(--space-xl);
        }

        .stat-number {
          font-family: var(--font-display);
          font-size: clamp(32px, 5vw, 48px);
          font-weight: 700;
          color: var(--color-ink);
          margin-bottom: var(--space-md);
        }

        .stat-label {
          font-size: 14px;
          color: var(--color-mute);
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 600;
        }
      `}</style>
    </section>
  )
}

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <Loader isLoading={loading} />
      <Floating3DObjects />
      <UtilityBar />
      <PrimaryNav />
      
      <main>
        <HeroSection />
        <StatsSection />
        <ImageGallery images={GALLERY_IMAGES} />
        <VideoReelSection initialReels={INITIAL_REELS} isAdmin={true} />
      </main>

      <Footer />
    </>
  )
}
