import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import IMAGES from '../../assets/index'

const categories = [
  {
    id: 1,
    name: 'Starters',
    description: 'Elegant preludes to your culinary journey — from oysters to artisanal foie gras.',
    price: 'From $28',
    image: IMAGES.appetizer,
    items: 12,
  },
  {
    id: 2,
    name: 'Main Course',
    description: 'Premium cuts, exquisite seafood, and chef-crafted masterpieces.',
    price: 'From $85',
    image: IMAGES.wagyu,
    items: 18,
  },
  {
    id: 3,
    name: 'Seafood',
    description: 'Daily-caught treasures from the ocean, prepared with French finesse.',
    price: 'From $65',
    image: IMAGES.lobster,
    items: 10,
  },
  {
    id: 4,
    name: 'Desserts',
    description: 'Sweet finales that linger in memory — artisanal, decadent, unforgettable.',
    price: 'From $24',
    image: IMAGES.lavaCake,
    items: 9,
  },
]

function CategoryCard({ cat, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      style={{ position: 'relative', borderRadius: 22, overflow: 'hidden', cursor: 'pointer', group: true }}
      className="img-zoom-container"
    >
      {/* Image */}
      <img
        src={cat.image}
        alt={cat.name}
        style={{ width: '100%', height: 400, objectFit: 'cover', display: 'block' }}
        loading="lazy"
      />

      {/* Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to top, rgba(9,9,9,0.95) 0%, rgba(9,9,9,0.4) 55%, transparent 100%)',
        transition: 'opacity 0.4s ease',
      }} />

      {/* Gold border on hover via shadow */}
      <div style={{
        position: 'absolute',
        inset: 0,
        borderRadius: 22,
        boxShadow: '0 0 0 0 rgba(212,175,55,0)',
        transition: 'box-shadow 0.4s ease',
      }} />

      {/* Content */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: '28px 28px 32px',
      }}>
        {/* Items badge */}
        <span style={{
          display: 'inline-block',
          fontFamily: "'Poppins', sans-serif",
          fontSize: 10,
          letterSpacing: '2px',
          textTransform: 'uppercase',
          color: 'rgba(212,175,55,0.9)',
          background: 'rgba(212,175,55,0.1)',
          border: '1px solid rgba(212,175,55,0.25)',
          padding: '4px 10px',
          borderRadius: 20,
          marginBottom: 12,
        }}>
          {cat.items} Items
        </span>

        <h3 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 26,
          fontWeight: 700,
          color: '#fff',
          marginBottom: 10,
        }}>{cat.name}</h3>

        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 13,
          color: 'rgba(255,255,255,0.6)',
          lineHeight: 1.6,
          marginBottom: 16,
        }}>{cat.description}</p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 18,
            fontWeight: 600,
            color: '#D4AF37',
          }}>{cat.price}</span>
          <Link
            to="/menu"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              color: '#D4AF37',
              textDecoration: 'none',
              fontFamily: "'Poppins', sans-serif",
              fontSize: 11,
              letterSpacing: '2px',
              textTransform: 'uppercase',
            }}
          >
            Explore <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default function FeaturedMenuSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section style={{ background: '#0D0D0D', padding: '120px 0' }} id="featured-menu">
      <div className="container-luxury">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: 72 }}
        >
          <span className="section-label" style={{ justifyContent: 'center', marginBottom: 20 }}>
            Explore Our Menu
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(36px, 5vw, 58px)',
            fontWeight: 800,
            color: '#fff',
            marginBottom: 16,
            lineHeight: 1.1,
          }}>
            Featured <span className="text-gold-gradient">Categories</span>
          </h2>
          <div className="gold-divider" />
        </motion.div>

        {/* Category grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 20,
        }}>
          {categories.map((cat, i) => (
            <CategoryCard key={cat.id} cat={cat} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          style={{ textAlign: 'center', marginTop: 56 }}
        >
          <Link to="/menu" className="btn-primary">
            <span>View Complete Menu</span>
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
