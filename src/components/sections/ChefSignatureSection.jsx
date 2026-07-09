import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { ArrowRight, Leaf, Flame, Clock } from 'lucide-react'
import IMAGES from '../../assets/index'

const ingredients = [
  'A5 Wagyu Beef', 'Black Winter Truffle', 'Fleur de Sel',
  'Aged Cabernet Jus', 'Micro Thyme', 'Bone Marrow Butter',
]

export default function ChefSignatureSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section
      ref={ref}
      style={{ background: '#090909', padding: '120px 0', overflow: 'hidden' }}
      id="chef-signature"
    >
      <div className="container-luxury">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 80,
          alignItems: 'center',
        }}
        className="chef-sig-grid"
        >
          {/* Left — Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ position: 'relative' }}
          >
            {/* Main image */}
            <div style={{
              borderRadius: 24,
              overflow: 'hidden',
              border: '1px solid rgba(212,175,55,0.2)',
              boxShadow: '0 40px 100px rgba(0,0,0,0.7), 0 0 40px rgba(212,175,55,0.08)',
            }}>
              <div className="img-zoom-container" style={{ aspectRatio: '4/5' }}>
                <img
                  src={IMAGES.wagyu}
                  alt="Chef's signature dish — Wagyu steak"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </div>

            {/* Floating chef card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="glass-gold"
              style={{
                position: 'absolute',
                bottom: -24,
                right: -32,
                padding: '20px 24px',
                borderRadius: 16,
                minWidth: 220,
              }}
            >
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <img
                  src={IMAGES.chef}
                  alt="Executive Chef"
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid #D4AF37',
                  }}
                />
                <div>
                  <div style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 15,
                    fontWeight: 600,
                    color: '#fff',
                    marginBottom: 2,
                  }}>Marcus Dubois</div>
                  <div style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: 10,
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    color: '#D4AF37',
                  }}>Executive Chef</div>
                </div>
              </div>
            </motion.div>

            {/* Gold dot accent */}
            <div style={{
              position: 'absolute',
              top: -20,
              left: -20,
              width: 120,
              height: 120,
              borderRadius: '50%',
              border: '1px solid rgba(212,175,55,0.15)',
              zIndex: -1,
            }} />
          </motion.div>

          {/* Right — Story */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          >
            <span className="section-label" style={{ marginBottom: 20 }}>
              Chef's Signature
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 800,
              color: '#fff',
              marginBottom: 8,
              lineHeight: 1.1,
            }}>
              The Art of
            </h2>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: 24,
            }} className="text-gold-gradient">
              Perfection
            </h2>
            <div className="gold-divider" style={{ margin: '0 0 28px' }} />

            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 15,
              color: '#888',
              lineHeight: 1.85,
              marginBottom: 28,
            }}>
              Chef Marcus Dubois brings over 25 years of culinary mastery from the finest kitchens in Paris, Tokyo, and New York. His philosophy is simple: let premium ingredients speak their truth, then elevate them with precision and passion.
            </p>

            {/* Cooking philosophy */}
            <div style={{
              padding: '20px 24px',
              borderRadius: 14,
              background: 'rgba(212,175,55,0.04)',
              border: '1px solid rgba(212,175,55,0.15)',
              marginBottom: 28,
            }}>
              <p style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 16,
                fontStyle: 'italic',
                color: 'rgba(255,255,255,0.8)',
                lineHeight: 1.7,
              }}>
                "I believe every dish should tell a story — of the land it came from, the hands that prepared it, and the soul that inspired it."
              </p>
              <div style={{
                marginTop: 12,
                fontFamily: "'Poppins', sans-serif",
                fontSize: 11,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: '#D4AF37',
              }}>— Chef Marcus Dubois</div>
            </div>

            {/* Dish stats */}
            <div style={{ display: 'flex', gap: 20, marginBottom: 28, flexWrap: 'wrap' }}>
              {[
                { icon: Clock, label: 'Prep Time', value: '4 Hours' },
                { icon: Flame, label: 'Technique', value: 'Sous Vide' },
                { icon: Leaf, label: 'Origin', value: 'Hokkaido, Japan' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} style={{
                  padding: '14px 18px',
                  borderRadius: 12,
                  border: '1px solid rgba(212,175,55,0.15)',
                  background: 'rgba(255,255,255,0.02)',
                  flex: 1,
                  minWidth: 100,
                }}>
                  <Icon size={14} color="#D4AF37" style={{ marginBottom: 6 }} />
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#888', marginBottom: 4 }}>
                    {label}
                  </div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#fff', fontWeight: 500 }}>
                    {value}
                  </div>
                </div>
              ))}
            </div>

            {/* Ingredients */}
            <div style={{ marginBottom: 32 }}>
              <div style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: 11,
                letterSpacing: '2.5px',
                textTransform: 'uppercase',
                color: '#D4AF37',
                marginBottom: 12,
              }}>Key Ingredients</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {ingredients.map(ing => (
                  <span
                    key={ing}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 12,
                      color: 'rgba(255,255,255,0.65)',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      padding: '5px 12px',
                      borderRadius: 20,
                    }}
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            <Link to="/reservations" className="btn-primary">
              <span>Reserve & Experience</span>
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .chef-sig-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  )
}
