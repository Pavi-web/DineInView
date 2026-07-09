import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react'
import IMAGES from '../../assets/index'

const galleryItems = [
  { id: 1, src: IMAGES.wagyu, alt: 'Wagyu Steak', category: 'Food' },
  { id: 2, src: IMAGES.interior, alt: 'Restaurant Interior', category: 'Restaurant' },
  { id: 3, src: IMAGES.lobster, alt: 'Lobster', category: 'Food' },
  { id: 4, src: IMAGES.privateDining, alt: 'Private Dining', category: 'Restaurant' },
  { id: 5, src: IMAGES.lavaCake, alt: 'Lava Cake', category: 'Desserts' },
  { id: 6, src: IMAGES.cocktail, alt: 'Premium Cocktail', category: 'Cocktails' },
  { id: 7, src: IMAGES.salmon, alt: 'Grilled Salmon', category: 'Food' },
  { id: 8, src: IMAGES.wine, alt: 'Wine Collection', category: 'Restaurant' },
  { id: 9, src: IMAGES.pasta, alt: 'Artisan Pasta', category: 'Food' },
  { id: 10, src: IMAGES.kitchen, alt: 'Kitchen', category: 'Kitchen' },
  { id: 11, src: IMAGES.seafoodPlatter, alt: 'Seafood Platter', category: 'Food' },
  { id: 12, src: IMAGES.dessertPlate, alt: 'Dessert Plate', category: 'Desserts' },
]

const filters = ['All', 'Food', 'Restaurant', 'Desserts', 'Cocktails', 'Kitchen']

export default function DiningGallerySection() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  const filtered = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(g => g.category === activeFilter)

  const openLightbox = (i) => setLightboxIndex(i)
  const closeLightbox = () => setLightboxIndex(null)
  const prevImage = () => setLightboxIndex(i => (i - 1 + filtered.length) % filtered.length)
  const nextImage = () => setLightboxIndex(i => (i + 1) % filtered.length)

  return (
    <section style={{ background: '#090909', padding: '120px 0' }} id="gallery" ref={ref}>
      <div className="container-luxury">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: 48 }}
        >
          <span className="section-label" style={{ justifyContent: 'center', marginBottom: 20 }}>
            Visual Stories
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(36px, 5vw, 58px)',
            fontWeight: 800,
            color: '#fff',
            marginBottom: 16,
          }}>
            Dining <span className="text-gold-gradient">Gallery</span>
          </h2>
          <div className="gold-divider" />
        </motion.div>

        {/* Filter tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 52, flexWrap: 'wrap' }}>
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: 11,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                padding: '9px 20px',
                borderRadius: 40,
                border: `1px solid ${activeFilter === f ? '#D4AF37' : 'rgba(255,255,255,0.1)'}`,
                background: activeFilter === f ? 'rgba(212,175,55,0.12)' : 'transparent',
                color: activeFilter === f ? '#D4AF37' : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="masonry-grid">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="masonry-grid-item"
              onClick={() => openLightbox(i)}
              style={{ position: 'relative', cursor: 'pointer' }}
            >
              <div className="img-zoom-container">
                <img
                  src={item.src}
                  alt={item.alt}
                  style={{ width: '100%', display: 'block', borderRadius: 16 }}
                  loading="lazy"
                />
              </div>
              {/* Hover overlay */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0,0,0,0)',
                borderRadius: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.3s ease',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(0,0,0,0.55)'
                  e.currentTarget.querySelector('.zoom-icon').style.opacity = '1'
                  e.currentTarget.querySelector('.zoom-icon').style.transform = 'scale(1)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(0,0,0,0)'
                  e.currentTarget.querySelector('.zoom-icon').style.opacity = '0'
                  e.currentTarget.querySelector('.zoom-icon').style.transform = 'scale(0.8)'
                }}
              >
                <div className="zoom-icon" style={{
                  opacity: 0,
                  transform: 'scale(0.8)',
                  transition: 'all 0.3s ease',
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  background: 'rgba(212,175,55,0.2)',
                  border: '1px solid rgba(212,175,55,0.6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#D4AF37',
                }}>
                  <ZoomIn size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }}
            >
              <img
                src={filtered[lightboxIndex]?.src}
                alt={filtered[lightboxIndex]?.alt}
                style={{
                  maxWidth: '90vw',
                  maxHeight: '85vh',
                  objectFit: 'contain',
                  borderRadius: 16,
                  border: '1px solid rgba(212,175,55,0.2)',
                }}
              />
              {/* Close */}
              <button
                onClick={closeLightbox}
                style={{
                  position: 'absolute',
                  top: -20,
                  right: -20,
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: 'rgba(212,175,55,0.15)',
                  border: '1px solid rgba(212,175,55,0.4)',
                  color: '#D4AF37',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={18} />
              </button>
              {/* Prev/Next */}
              {['prev', 'next'].map(dir => (
                <button
                  key={dir}
                  onClick={dir === 'prev' ? prevImage : nextImage}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    [dir === 'prev' ? 'left' : 'right']: -60,
                    transform: 'translateY(-50%)',
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: 'rgba(212,175,55,0.12)',
                    border: '1px solid rgba(212,175,55,0.3)',
                    color: '#D4AF37',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {dir === 'prev' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
                </button>
              ))}
              {/* Caption */}
              <div style={{
                position: 'absolute',
                bottom: -40,
                left: '50%',
                transform: 'translateX(-50%)',
                fontFamily: "'Poppins', sans-serif",
                fontSize: 12,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'rgba(212,175,55,0.7)',
                whiteSpace: 'nowrap',
              }}>
                {filtered[lightboxIndex]?.alt} · {lightboxIndex + 1} / {filtered.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
