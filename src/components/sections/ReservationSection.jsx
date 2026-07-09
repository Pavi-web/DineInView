import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, Clock, Users, Star, Send } from 'lucide-react'
import toast from 'react-hot-toast'
import IMAGES from '../../assets/index'

const times = [
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM',
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM',
]

const occasions = [
  'Birthday', 'Anniversary', "Valentine's Day", "Business Dinner",
  "Wedding Proposal", "Family Gathering", "Other",
]

export default function ReservationSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })
  const [form, setForm] = useState({
    name: '', email: '', phone: '', guests: '2',
    date: '', time: '', occasion: '', request: '',
  })

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.date || !form.time) {
      toast.error('Please fill in all required fields')
      return
    }
    toast.success('🍽️ Reservation request received! We\'ll confirm within 2 hours.', {
      style: {
        background: '#1D1D1D',
        color: '#fff',
        border: '1px solid rgba(212,175,55,0.3)',
        borderRadius: '12px',
      },
      duration: 5000,
    })
  }

  return (
    <section
      style={{
        position: 'relative',
        padding: '120px 0',
        background: '#141414',
        overflow: 'hidden',
      }}
      id="reservation"
    >
      {/* Bg image with overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url(${IMAGES.interior})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        opacity: 0.12,
      }} />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, rgba(20,20,20,0.97), rgba(20,20,20,0.92))',
      }} />

      <div className="container-luxury" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: 72 }}
        >
          <span className="section-label" style={{ justifyContent: 'center', marginBottom: 20 }}>
            Reserve Your Table
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(36px, 5vw, 58px)',
            fontWeight: 800,
            color: '#fff',
            marginBottom: 16,
          }}>
            Make a <span className="text-gold-gradient">Reservation</span>
          </h2>
          <div className="gold-divider" />
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 15,
            color: '#888',
            maxWidth: 460,
            margin: '20px auto 0',
            lineHeight: 1.8,
          }}>
            Reserve your table for an extraordinary dining experience. We confirm all reservations within 2 hours.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="glass-gold"
          style={{
            maxWidth: 860,
            margin: '0 auto',
            borderRadius: 28,
            padding: 'clamp(32px, 5vw, 56px)',
          }}
        >
          <form onSubmit={handleSubmit}>
            {/* Row 1: Name & Email */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }} className="form-grid">
              <div>
                <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>
                  Full Name *
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="luxury-input"
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>
                  Email Address *
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="luxury-input"
                  required
                />
              </div>
            </div>

            {/* Row 2: Phone & Guests */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }} className="form-grid">
              <div>
                <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>
                  Phone Number
                </label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+1 (000) 000-0000"
                  className="luxury-input"
                />
              </div>
              <div>
                <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>
                  Number of Guests *
                </label>
                <select
                  name="guests"
                  value={form.guests}
                  onChange={handleChange}
                  className="luxury-input luxury-select"
                >
                  {[1,2,3,4,5,6,7,8,9,10].map(n => (
                    <option key={n} value={n} style={{ background: '#1D1D1D' }}>
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 3: Date & Time */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }} className="form-grid">
              <div>
                <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>
                  Date *
                </label>
                <input
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                  className="luxury-input"
                  style={{ colorScheme: 'dark' }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>
                  Preferred Time *
                </label>
                <select
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  className="luxury-input luxury-select"
                  required
                >
                  <option value="" style={{ background: '#1D1D1D' }}>Select time</option>
                  {times.map(t => (
                    <option key={t} value={t} style={{ background: '#1D1D1D' }}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 4: Occasion */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>
                Special Occasion
              </label>
              <select
                name="occasion"
                value={form.occasion}
                onChange={handleChange}
                className="luxury-input luxury-select"
              >
                <option value="" style={{ background: '#1D1D1D' }}>Select occasion (optional)</option>
                {occasions.map(o => (
                  <option key={o} value={o} style={{ background: '#1D1D1D' }}>{o}</option>
                ))}
              </select>
            </div>

            {/* Row 5: Special Request */}
            <div style={{ marginBottom: 36 }}>
              <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>
                Special Requests
              </label>
              <textarea
                name="request"
                value={form.request}
                onChange={handleChange}
                placeholder="Dietary requirements, celebrations, allergies, seating preferences..."
                className="luxury-input"
                rows={3}
                style={{ resize: 'vertical', fontFamily: "'Inter', sans-serif" }}
              />
            </div>

            {/* Submit */}
            <div style={{ textAlign: 'center' }}>
              <button type="submit" className="btn-primary" style={{ fontSize: 13, padding: '18px 52px' }}>
                <span>Reserve Now</span>
                <Send size={16} />
              </button>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                color: '#666',
                marginTop: 16,
              }}>
                We confirm all reservations within 2 hours · Cancellations accepted 24 hours prior
              </p>
            </div>
          </form>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
