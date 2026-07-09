import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Send, Star } from 'lucide-react'
import toast from 'react-hot-toast'
import IMAGES from '../../assets/index'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    toast.success('Welcome to DineInView! Exclusive experiences await.', {
      style: { background: '#1D1D1D', color: '#fff', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px' },
    })
    setEmail('')
  }

  return (
    <section
      ref={ref}
      style={{ position: 'relative', padding: '100px 0', background: '#090909', overflow: 'hidden' }}
      id="newsletter"
    >
      {/* Background image overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url(${IMAGES.tableSetup})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.07,
      }} />

      {/* Gold gradient orbs */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 600,
        height: 400,
        background: 'radial-gradient(ellipse, rgba(212,175,55,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container-luxury" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        {/* Star icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 24 }}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={16} fill="#D4AF37" stroke="none" />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span className="section-label" style={{ justifyContent: 'center', marginBottom: 20 }}>
            Stay Connected
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: 800,
            color: '#fff',
            marginBottom: 16,
            lineHeight: 1.15,
          }}>
            Exclusive Dining,{' '}
            <span className="text-gold-gradient">Extraordinary Moments</span>
          </h2>
          <div className="gold-divider" />
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 15,
            color: '#888',
            maxWidth: 480,
            margin: '20px auto 44px',
            lineHeight: 1.8,
          }}>
            Join our exclusive circle. Receive early access to seasonal menus, private events, wine tastings, and curated dining experiences.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            display: 'flex',
            maxWidth: 500,
            margin: '0 auto',
            gap: 12,
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="luxury-input"
            style={{ flex: 1, minWidth: 260 }}
            required
          />
          <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>
            <span>Subscribe</span>
            <Send size={15} />
          </button>
        </motion.form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 12,
            color: '#555',
            marginTop: 20,
          }}
        >
          No spam. Unsubscribe anytime. Your privacy is respected.
        </motion.p>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 40, flexWrap: 'wrap' }}
        >
          {[
            '🍾 Exclusive Events',
            '🍽️ Seasonal Menus',
            '🥂 Wine Releases',
            '🎁 Member Offers',
          ].map(pill => (
            <span
              key={pill}
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: 12,
                color: 'rgba(212,175,55,0.8)',
                background: 'rgba(212,175,55,0.06)',
                border: '1px solid rgba(212,175,55,0.15)',
                padding: '7px 16px',
                borderRadius: 40,
              }}
            >
              {pill}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
