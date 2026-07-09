import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react'
import IMAGES from '../assets/index'

const ALL_GALLERY = [
  { id: 1, src: IMAGES.wagyu, alt: 'A5 Wagyu Steak', category: 'Food' },
  { id: 2, src: IMAGES.interior, alt: 'Restaurant Interior', category: 'Restaurant' },
  { id: 3, src: IMAGES.lobster, alt: 'Whole Grilled Lobster', category: 'Food' },
  { id: 4, src: IMAGES.privateDining, alt: 'Private Dining Room', category: 'Private Dining' },
  { id: 5, src: IMAGES.lavaCake, alt: 'Chocolate Lava Cake', category: 'Food' },
  { id: 6, src: IMAGES.cocktail, alt: 'Artisan Cocktail', category: 'Kitchen' },
  { id: 7, src: IMAGES.salmon, alt: 'Scottish Salmon', category: 'Food' },
  { id: 8, src: IMAGES.wine, alt: 'Wine Collection', category: 'Restaurant' },
  { id: 9, src: IMAGES.pasta, alt: 'Black Truffle Pasta', category: 'Food' },
  { id: 10, src: IMAGES.interior2, alt: 'Main Dining Hall', category: 'Restaurant' },
  { id: 11, src: IMAGES.chefCooking, alt: 'Chef in Action', category: 'Kitchen' },
  { id: 12, src: IMAGES.dessertPlate, alt: 'Artisan Dessert', category: 'Food' },
  { id: 13, src: IMAGES.chef2, alt: 'Chef Plating', category: 'Kitchen' },
  { id: 14, src: IMAGES.tableSetup, alt: 'Table Setting', category: 'Restaurant' },
  { id: 15, src: IMAGES.wineEvent, alt: 'Wine Tasting Event', category: 'Events' },
  { id: 16, src: IMAGES.ambiance, alt: 'Dining Ambiance', category: 'Restaurant' },
]

const FILTERS = ['All', 'Food', 'Restaurant', 'Kitchen', 'Private Dining', 'Events']

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const items = filter === 'All' ? ALL_GALLERY : ALL_GALLERY.filter(i => i.category === filter)

  return (
    <div style={{ background: '#090909', minHeight: '100vh', paddingTop: 100 }}>
      {/* Header */}
      <section style={{ padding: '60px 0 48px', background: '#141414', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="container-luxury" style={{ textAlign: 'center' }}>
          <span className="section-label" style={{ justifyContent: 'center', marginBottom: 16 }}>Visual Stories</span>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 800, color: '#fff', marginBottom: 16 }}>
            Our <span className="text-gold-gradient">Gallery</span>
          </h1>
          <div className="gold-divider" />
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: '#888', maxWidth: 460, margin: '16px auto 0', lineHeight: 1.8 }}>
            A visual journey through our cuisine, spaces, and moments that define DineInView.
          </p>
        </div>
      </section>

      <div className="container-luxury" style={{ padding: '48px 24px' }}>
        {/* Filters */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 48, flexWrap: 'wrap' }}>
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: 11,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                padding: '9px 22px',
                borderRadius: 40,
                border: `1px solid ${filter === f ? '#D4AF37' : 'rgba(255,255,255,0.1)'}`,
                background: filter === f ? 'rgba(212,175,55,0.12)' : 'transparent',
                color: filter === f ? '#D4AF37' : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >{f}</button>
          ))}
        </div>

        {/* Masonry */}
        <div className="masonry-grid">
          <AnimatePresence>
            {items.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="masonry-grid-item"
                onClick={() => setLightbox(i)}
              >
                <div className="img-zoom-container" style={{ position: 'relative' }}>
                  <img src={item.src} alt={item.alt} style={{ width: '100%', display: 'block' }} loading="lazy" />
                  <div
                    style={{
                      position: 'absolute', inset: 0, background: 'rgba(0,0,0,0)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'background 0.3s',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgba(0,0,0,0.55)'
                      e.currentTarget.querySelector('.gi').style.opacity = '1'
                      e.currentTarget.querySelector('.gi').style.transform = 'scale(1)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(0,0,0,0)'
                      e.currentTarget.querySelector('.gi').style.opacity = '0'
                      e.currentTarget.querySelector('.gi').style.transform = 'scale(0.8)'
                    }}
                  >
                    <div className="gi" style={{
                      opacity: 0, transform: 'scale(0.8)', transition: 'all 0.3s',
                      width: 52, height: 52, borderRadius: '50%',
                      background: 'rgba(212,175,55,0.2)', border: '1px solid rgba(212,175,55,0.6)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D4AF37',
                    }}>
                      <ZoomIn size={20} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              onClick={e => e.stopPropagation()}
              style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }}
            >
              <img
                src={items[lightbox]?.src}
                alt={items[lightbox]?.alt}
                style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain', borderRadius: 16, border: '1px solid rgba(212,175,55,0.2)' }}
              />
              <button onClick={() => setLightbox(null)} style={{ position: 'absolute', top: -20, right: -20, width: 44, height: 44, borderRadius: '50%', background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.4)', color: '#D4AF37', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <X size={18} />
              </button>
              {['prev', 'next'].map(dir => (
                <button
                  key={dir}
                  onClick={() => setLightbox(i => dir === 'prev' ? (i - 1 + items.length) % items.length : (i + 1) % items.length)}
                  style={{ position: 'absolute', top: '50%', [dir === 'prev' ? 'left' : 'right']: -60, transform: 'translateY(-50%)', width: 44, height: 44, borderRadius: '50%', background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.3)', color: '#D4AF37', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  {dir === 'prev' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
                </button>
              ))}
              <div style={{ position: 'absolute', bottom: -40, left: '50%', transform: 'translateX(-50%)', fontFamily: "'Poppins', sans-serif", fontSize: 12, letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(212,175,55,0.7)', whiteSpace: 'nowrap' }}>
                {items[lightbox]?.alt} · {lightbox + 1} / {items.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
