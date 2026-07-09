import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronDown, ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import GoldParticles from '../animations/GoldParticles'
import IMAGES from '../../assets/index'

export default function HeroSection() {
  const imgRef = useRef(null)
  const heroRef = useRef(null)

  useEffect(() => {
    if (imgRef.current) {
      gsap.fromTo(imgRef.current,
        { scale: 1.1 },
        { scale: 1.18, duration: 12, ease: 'none', repeat: -1, yoyo: true }
      )
    }
  }, [])

  const scrollDown = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
  }

  return (
    <section ref={heroRef} className="hero-section" id="hero">
      {/* Background image with GSAP slow zoom */}
      <div className="hero-bg">
        <img
          ref={imgRef}
          src={IMAGES.wagyu}
          alt="Luxury Wagyu steak — DineInView signature dish"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />
        <div className="hero-overlay" />
        {/* Extra radial gradient from bottom */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '40%',
          background: 'linear-gradient(to top, #090909, transparent)',
          zIndex: 1,
        }} />
      </div>

      {/* Gold particles */}
      <GoldParticles count={50} />

      {/* Hero content */}
      <div className="hero-content" style={{ zIndex: 3 }}>
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}
        >
          <span className="section-label">
            Michelin Starred Restaurant
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(42px, 7vw, 90px)',
            fontWeight: 800,
            lineHeight: 1.08,
            marginBottom: 28,
            letterSpacing: '-1px',
          }}
        >
          Experience{' '}
          <span className="text-gold-gradient">
            Culinary
          </span>
          <br />Excellence
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          style={{
            width: 80,
            height: 1,
            background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)',
            margin: '0 auto 28px',
          }}
        />

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(15px, 1.8vw, 18px)',
            color: 'rgba(255,255,255,0.7)',
            maxWidth: 580,
            margin: '0 auto 44px',
            lineHeight: 1.75,
          }}
        >
          Welcome to DineInView, where every dish is thoughtfully crafted, every ingredient carefully selected, and every dining experience becomes an unforgettable memory.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <Link to="/reservations" className="btn-primary">
            <span>Reserve a Table</span>
            <ArrowRight size={16} />
          </Link>
          <Link to="/menu" className="btn-outline">
            <span>Explore Our Menu</span>
          </Link>
        </motion.div>

        {/* Rating badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          style={{
            display: 'flex',
            gap: 32,
            justifyContent: 'center',
            marginTop: 56,
            flexWrap: 'wrap',
          }}
        >
          {[
            { label: 'Michelin Stars', value: '⭐⭐⭐' },
            { label: 'James Beard Award', value: '🏆' },
            { label: 'Forbes Travel', value: '⬛⬛⬛⬛⬛' },
          ].map(({ label, value }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 14, marginBottom: 4 }}>{value}</div>
              <div style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: 10,
                letterSpacing: '2.5px',
                textTransform: 'uppercase',
                color: 'rgba(212,175,55,0.7)',
              }}>{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        style={{
          position: 'absolute',
          bottom: 40,
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'none',
          border: '1px solid rgba(212,175,55,0.4)',
          borderRadius: '50%',
          width: 48,
          height: 48,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: '#D4AF37',
          zIndex: 4,
          animation: 'float 2.5s ease-in-out infinite',
        }}
        aria-label="Scroll down"
      >
        <ChevronDown size={20} />
      </motion.button>
    </section>
  )
}
