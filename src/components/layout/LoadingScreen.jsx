import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.()
    }, 3200)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1, ease: 'easeInOut' } }}
    >
      {/* Animated logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ textAlign: 'center' }}
      >
        {/* Logo mark */}
        <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'center' }}>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            style={{
              width: 64,
              height: 64,
              border: '1.5px solid rgba(212,175,55,0.3)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            <div style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #D4AF37, #F5D77B)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
            }}>
              🍽️
            </div>
          </motion.div>
        </div>

        {/* Wordmark */}
        <motion.h1
          className="gold-shimmer"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(32px, 5vw, 56px)',
            fontWeight: 700,
            letterSpacing: '4px',
            marginBottom: 8,
          }}
        >
          DineInView
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: 11,
            letterSpacing: '4px',
            textTransform: 'uppercase',
            color: 'rgba(212,175,55,0.7)',
            marginBottom: 48,
          }}
        >
          Where Luxury Meets Flavor
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 13,
            color: 'rgba(255,255,255,0.35)',
            letterSpacing: '1px',
          }}
        >
          Preparing an unforgettable dining experience...
        </motion.p>

        {/* Loading bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{ marginTop: 32, display: 'flex', justifyContent: 'center' }}
        >
          <div style={{
            width: 200,
            height: 1,
            background: 'rgba(212,175,55,0.15)',
            borderRadius: 1,
            overflow: 'hidden',
          }}>
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ delay: 1.5, duration: 1.5, ease: 'easeInOut' }}
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #D4AF37, #F5D77B)',
                boxShadow: '0 0 8px rgba(212,175,55,0.8)',
              }}
            />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
