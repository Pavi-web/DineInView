import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'
import toast from 'react-hot-toast'

const hours = [
  { day: 'Monday – Thursday', hours: '12:00 PM – 10:00 PM' },
  { day: 'Friday – Saturday', hours: '12:00 PM – 11:30 PM' },
  { day: 'Sunday', hours: '11:00 AM – 9:00 PM' },
]

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    toast.success('Message sent! We\'ll respond within 24 hours.', {
      style: { background: '#1D1D1D', color: '#fff', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px' },
    })
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div style={{ background: '#090909', minHeight: '100vh', paddingTop: 100 }}>
      {/* Header */}
      <section style={{ padding: '60px 0 48px', background: '#141414', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="container-luxury" style={{ textAlign: 'center' }}>
          <span className="section-label" style={{ justifyContent: 'center', marginBottom: 16 }}>Get In Touch</span>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 800, color: '#fff', marginBottom: 16 }}>
            Contact <span className="text-gold-gradient">Us</span>
          </h1>
          <div className="gold-divider" />
        </div>
      </section>

      <div className="container-luxury" ref={ref} style={{ padding: '80px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 64 }} className="form-grid">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 700, color: '#fff', marginBottom: 8 }}>We'd Love<br />to Hear From You</h2>
            <div className="gold-divider" style={{ margin: '16px 0 28px' }} />
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#888', lineHeight: 1.8, marginBottom: 40 }}>
              Whether you have a question about our menu, want to plan a private event, or simply want to say hello — our team is here.
            </p>

            {[
              { icon: MapPin, label: 'Address', value: '42 Elegance Boulevard, Luxury Quarter, New York, NY 10001' },
              { icon: Phone, label: 'Phone', value: '+1 (212) 555-9876', href: 'tel:+12125559876' },
              { icon: Mail, label: 'Email', value: 'dining@dineinview.com', href: 'mailto:dining@dineinview.com' },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} style={{ display: 'flex', gap: 16, marginBottom: 28 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={18} color="#D4AF37" />
                </div>
                <div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 4 }}>{label}</div>
                  {href ? (
                    <a href={href} style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#bbb', textDecoration: 'none' }}>{value}</a>
                  ) : (
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#bbb', lineHeight: 1.6 }}>{value}</div>
                  )}
                </div>
              </div>
            ))}

            {/* Hours */}
            <div style={{ padding: '24px', borderRadius: 16, background: 'rgba(212,175,55,0.04)', border: '1px solid rgba(212,175,55,0.15)', marginTop: 8 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16 }}>
                <Clock size={16} color="#D4AF37" />
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37' }}>Opening Hours</span>
              </div>
              {hours.map(h => (
                <div key={h.day} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#888' }}>{h.day}</span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{h.hours}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Map placeholder */}
            <div style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(212,175,55,0.15)', marginBottom: 32, height: 240, background: '#141414', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div style={{ textAlign: 'center', zIndex: 2 }}>
                <MapPin size={32} color="#D4AF37" style={{ marginBottom: 12 }} />
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: '#fff' }}>42 Elegance Boulevard</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#888', marginTop: 4 }}>New York, NY 10001</div>
              </div>
              {/* Gold grid pattern */}
              <div style={{
                position: 'absolute', inset: 0, opacity: 0.04,
                backgroundImage: 'linear-gradient(rgba(212,175,55,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,1) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }} />
            </div>

            <div className="glass-gold" style={{ borderRadius: 24, padding: '32px' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: '#fff', marginBottom: 24 }}>Send a Message</h3>
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }} className="inner-grid">
                  {['name', 'email'].map(f => (
                    <div key={f}>
                      <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>
                        {f === 'name' ? 'Full Name *' : 'Email *'}
                      </label>
                      <input
                        type={f === 'email' ? 'email' : 'text'}
                        value={form[f]}
                        onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))}
                        placeholder={f === 'name' ? 'Your name' : 'your@email.com'}
                        className="luxury-input"
                        required
                      />
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>Subject</label>
                  <input
                    value={form.subject}
                    onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                    placeholder="How can we help?"
                    className="luxury-input"
                  />
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>Message *</label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                    placeholder="Tell us about your inquiry..."
                    className="luxury-input"
                    rows={4}
                    style={{ resize: 'vertical' }}
                    required
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ justifyContent: 'center', width: '100%' }}>
                  <span>Send Message</span>
                  <Send size={16} />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .form-grid { grid-template-columns: 1fr !important; }
          .inner-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
