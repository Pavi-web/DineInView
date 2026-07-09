import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Award } from 'lucide-react'
import IMAGES from '../../assets/index'
import { Link } from 'react-router-dom'

const dishes = [
  {
    id: 1,
    name: 'Prime Wagyu Steak',
    description: 'A5 Japanese Wagyu, truffle butter, micro herbs, and aged balsamic reduction on black granite.',
    price: '$185',
    rating: 5,
    image: IMAGES.wagyu,
    tag: "Chef's Signature",
    category: 'Steaks',
  },
  {
    id: 2,
    name: 'Atlantic Lobster',
    description: 'Whole Nova Scotia lobster, saffron velouté, caviar pearls, and champagne foam.',
    price: '$145',
    rating: 5,
    image: IMAGES.lobster,
    tag: "Chef's Recommended",
    category: 'Seafood',
  },
  {
    id: 3,
    name: 'Seared Salmon',
    description: 'Scottish salmon, asparagus spears, lemon beurre blanc, and dill oil.',
    price: '$95',
    rating: 5,
    image: IMAGES.salmon,
    tag: 'Popular',
    category: 'Seafood',
  },
  {
    id: 4,
    name: 'Black Truffle Pasta',
    description: 'Hand-rolled pappardelle, Périgord black truffle, aged parmesan, and 24-karat gold flakes.',
    price: '$115',
    rating: 5,
    image: IMAGES.pasta,
    tag: 'Seasonal',
    category: 'Pasta',
  },
  {
    id: 5,
    name: 'Chocolate Lava Cake',
    description: 'Valrhona 72% dark chocolate, molten center, vanilla bean ice cream, and raspberry coulis.',
    price: '$45',
    rating: 5,
    image: IMAGES.lavaCake,
    tag: 'Dessert',
    category: 'Desserts',
  },
  {
    id: 6,
    name: 'Artisan Cocktail',
    description: 'Hand-crafted seasonal cocktails with premium spirits, edible gold, and exotic botanicals.',
    price: '$32',
    rating: 5,
    image: IMAGES.cocktail,
    tag: 'Signature',
    category: 'Cocktails',
  },
]

function StarRating({ count = 5 }) {
  return (
    <div className="stars">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={12} fill="#D4AF37" stroke="none" />
      ))}
    </div>
  )
}

function DishCard({ dish, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="luxury-card"
      style={{ cursor: 'pointer' }}
    >
      {/* Image */}
      <div className="img-zoom-container" style={{ height: 280, position: 'relative' }}>
        <img
          src={dish.image}
          alt={dish.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          loading="lazy"
        />
        {/* Overlay gradient */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '50%',
          background: 'linear-gradient(to top, rgba(29,29,29,1), transparent)',
        }} />
        {/* Badge */}
        <div style={{ position: 'absolute', top: 16, left: 16 }}>
          <span className="badge-chef">
            <Award size={10} />
            {dish.tag}
          </span>
        </div>
        {/* Category */}
        <div style={{
          position: 'absolute',
          top: 16,
          right: 16,
          fontFamily: "'Poppins', sans-serif",
          fontSize: 10,
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.6)',
          background: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(8px)',
          padding: '4px 10px',
          borderRadius: 20,
          border: '1px solid rgba(255,255,255,0.1)',
        }}>
          {dish.category}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '24px 24px 28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <h3 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 20,
            fontWeight: 600,
            color: '#fff',
            lineHeight: 1.2,
          }}>{dish.name}</h3>
          <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: 12 }}>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 22,
              fontWeight: 700,
              color: '#D4AF37',
            }}>{dish.price}</div>
          </div>
        </div>

        <StarRating count={dish.rating} />

        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 13,
          color: '#888',
          lineHeight: 1.7,
          marginTop: 12,
          marginBottom: 20,
        }}>{dish.description}</p>

        <Link
          to="/menu"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontFamily: "'Poppins', sans-serif",
            fontSize: 11,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: '#D4AF37',
            textDecoration: 'none',
            transition: 'gap 0.3s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.gap = '12px'}
          onMouseLeave={e => e.currentTarget.style.gap = '6px'}
        >
          View Details
          <span style={{ fontSize: 16 }}>→</span>
        </Link>
      </div>
    </motion.div>
  )
}

export default function SignatureDishesSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section style={{ background: '#141414', padding: '120px 0' }} id="signature-dishes">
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
            Culinary Masterpieces
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(36px, 5vw, 58px)',
            fontWeight: 800,
            color: '#fff',
            marginBottom: 20,
            lineHeight: 1.1,
          }}>
            Signature <span className="text-gold-gradient">Dishes</span>
          </h2>
          <div className="gold-divider" />
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 16,
            color: '#888',
            maxWidth: 520,
            margin: '20px auto 0',
            lineHeight: 1.8,
          }}>
            Each dish is a work of art, crafted with the finest ingredients and presented with meticulous attention to detail.
          </p>
        </motion.div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 24,
        }}>
          {dishes.map((dish, i) => (
            <DishCard key={dish.id} dish={dish} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          style={{ textAlign: 'center', marginTop: 60 }}
        >
          <Link to="/menu" className="btn-outline">
            <span>View Full Menu</span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
