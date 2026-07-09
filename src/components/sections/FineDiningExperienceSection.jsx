import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import IMAGES from '../../assets/index'

const stats = [
  { value: 25, suffix: '+', label: 'Years of Excellence', sub: 'Culinary mastery since 1999' },
  { value: 50, suffix: 'K+', label: 'Happy Guests', sub: 'And counting worldwide' },
  { value: 15, suffix: '+', label: 'Award-Winning Chefs', sub: 'Michelin-starred team' },
  { value: 3, suffix: '⭐', label: 'Michelin Stars', sub: 'Top culinary recognition' },
]

const images = [
  { src: IMAGES.interior, alt: 'Luxury restaurant interior', span: 'tall' },
  { src: IMAGES.privateDining, alt: 'Private dining room', span: 'normal' },
  { src: IMAGES.wine, alt: 'Premium wine collection', span: 'normal' },
  { src: IMAGES.chef, alt: 'Chef preparing signature dish', span: 'wide' },
]

function StatCard({ stat, index, isVisible }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.7 }}
      style={{
        textAlign: 'center',
        padding: '32px 20px',
        borderRadius: 20,
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(212,175,55,0.15)',
        transition: 'all 0.3s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(212,175,55,0.4)'
        e.currentTarget.style.background = 'rgba(212,175,55,0.04)'
        e.currentTarget.style.transform = 'translateY(-4px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(212,175,55,0.15)'
        e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
        e.currentTarget.style.transform = 'none'
      }}
    >
      <div style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(40px, 4vw, 56px)',
        fontWeight: 800,
        lineHeight: 1,
        background: 'linear-gradient(135deg, #D4AF37, #F5D77B)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: 8,
      }}>
        {isVisible ? (
          <>
            <CountUp end={stat.value} duration={2.5} delay={index * 0.15} />
            {stat.suffix}
          </>
        ) : `0${stat.suffix}`}
      </div>
      <div style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 16,
        fontWeight: 600,
        color: '#fff',
        marginBottom: 6,
      }}>{stat.label}</div>
      <div style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: 12,
        color: '#666',
      }}>{stat.sub}</div>
    </motion.div>
  )
}

export default function FineDiningExperienceSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section style={{ background: '#141414', padding: '120px 0', overflow: 'hidden' }} id="experience">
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
            The DineInView Experience
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(36px, 5vw, 58px)',
            fontWeight: 800,
            color: '#fff',
            marginBottom: 16,
            lineHeight: 1.1,
          }}>
            Fine Dining{' '}
            <span className="text-gold-gradient">Redefined</span>
          </h2>
          <div className="gold-divider" />
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 16,
            color: '#888',
            maxWidth: 540,
            margin: '20px auto 0',
            lineHeight: 1.8,
          }}>
            From our intimate private dining rooms to our celebrated chef's table, every corner of DineInView is crafted for unforgettable moments.
          </p>
        </motion.div>

        {/* Image mosaic */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gridTemplateRows: 'auto auto',
          gap: 16,
          marginBottom: 72,
        }} className="experience-mosaic">
          {/* Large left image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="img-zoom-container"
            style={{
              gridRow: '1 / 3',
              borderRadius: 20,
              overflow: 'hidden',
              border: '1px solid rgba(212,175,55,0.15)',
            }}
          >
            <img src={IMAGES.interior} alt="Restaurant interior" style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: 400 }} />
          </motion.div>

          {/* Top right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="img-zoom-container"
            style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(212,175,55,0.15)' }}
          >
            <img src={IMAGES.privateDining} alt="Private dining" style={{ width: '100%', height: 200, objectFit: 'cover' }} />
          </motion.div>

          {/* Top far right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="img-zoom-container"
            style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(212,175,55,0.15)' }}
          >
            <img src={IMAGES.wine} alt="Wine collection" style={{ width: '100%', height: 200, objectFit: 'cover' }} />
          </motion.div>

          {/* Bottom right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="img-zoom-container"
            style={{
              gridColumn: '2 / 4',
              borderRadius: 20,
              overflow: 'hidden',
              border: '1px solid rgba(212,175,55,0.15)',
            }}
          >
            <img src={IMAGES.chefCooking} alt="Chef in kitchen" style={{ width: '100%', height: 200, objectFit: 'cover' }} />
          </motion.div>
        </div>

        {/* Stats grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 20,
        }}>
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} isVisible={inView} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .experience-mosaic {
            grid-template-columns: 1fr 1fr !important;
          }
          .experience-mosaic > div:first-child {
            grid-row: auto !important;
          }
          .experience-mosaic > div:last-child {
            grid-column: auto !important;
          }
        }
        @media (max-width: 480px) {
          .experience-mosaic {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
