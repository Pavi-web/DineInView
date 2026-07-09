import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Heart, Target, Users } from 'lucide-react'
import IMAGES from '../assets/index'

const team = [
  { name: 'Marcus Dubois', role: 'Executive Chef', image: IMAGES.chef, awards: '3 Michelin Stars' },
  { name: 'Sophie Laurent', role: 'Head Pastry Chef', image: IMAGES.person1, awards: 'Best Pastry Chef 2023' },
  { name: 'James Whitfield', role: 'Head Sommelier', image: IMAGES.person2, awards: 'Master Sommelier' },
  { name: 'Elena Marchetti', role: 'General Manager', image: IMAGES.person3, awards: '15 Years Excellence' },
]

const values = [
  { icon: Heart, title: 'Passion', desc: 'Every dish is prepared with love, dedication, and an unwavering commitment to quality.' },
  { icon: Award, title: 'Excellence', desc: 'We hold ourselves to the highest culinary standards, earning recognition worldwide.' },
  { icon: Target, title: 'Precision', desc: 'Every technique, every ingredient, every presentation is executed with meticulous care.' },
  { icon: Users, title: 'Hospitality', desc: 'Our guests are family. We exist to create warmth, comfort, and unforgettable experiences.' },
]

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <div style={{ background: '#090909', minHeight: '100vh', paddingTop: 100 }}>
      {/* Hero */}
      <section style={{ position: 'relative', height: 480, overflow: 'hidden' }}>
        <img src={IMAGES.interior} alt="DineInView restaurant" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(9,9,9,0.3), rgba(9,9,9,0.85))' }} />
        <div style={{ position: 'absolute', bottom: 60, left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}>
          <span className="section-label" style={{ justifyContent: 'center', marginBottom: 16 }}>Our Story</span>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 800, color: '#fff' }}>
            About <span className="text-gold-gradient">DineInView</span>
          </h1>
        </div>
      </section>

      <div className="container-luxury" style={{ padding: '80px 24px' }} ref={ref}>
        {/* Mission & Vision */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, marginBottom: 100 }} className="form-grid">
          {[
            {
              icon: Heart,
              title: 'Our Mission',
              text: 'To create extraordinary dining experiences that celebrate the art of food, the joy of hospitality, and the beauty of human connection. We believe every meal is an opportunity to create something meaningful — a memory that lasts a lifetime.',
            },
            {
              icon: Target,
              title: 'Our Vision',
              text: 'To be the world\'s most celebrated fine dining destination — a place where culinary innovation meets timeless tradition, and where every guest leaves having experienced something genuinely transformative through the power of exceptional food.',
            },
          ].map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              style={{
                padding: '40px 36px',
                borderRadius: 24,
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(212,175,55,0.15)',
              }}
            >
              <Icon size={32} color="#D4AF37" style={{ marginBottom: 20 }} />
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: '#fff', marginBottom: 16 }}>{title}</h2>
              <div className="gold-divider" style={{ margin: '0 0 20px' }} />
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: '#888', lineHeight: 1.85 }}>{text}</p>
            </motion.div>
          ))}
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ marginBottom: 100 }}
        >
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label" style={{ justifyContent: 'center', marginBottom: 16 }}>What Drives Us</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(30px, 4vw, 48px)', fontWeight: 800, color: '#fff' }}>
              Our Core <span className="text-gold-gradient">Values</span>
            </h2>
            <div className="gold-divider" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
            {values.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                style={{ padding: '32px 28px', borderRadius: 20, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(212,175,55,0.12)', textAlign: 'center', transition: 'all 0.3s ease' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(212,175,55,0.4)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(212,175,55,0.12)'; e.currentTarget.style.transform = 'none' }}
              >
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <Icon size={24} color="#D4AF37" />
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 600, color: '#fff', marginBottom: 12 }}>{title}</h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#888', lineHeight: 1.7 }}>{desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label" style={{ justifyContent: 'center', marginBottom: 16 }}>The People Behind the Magic</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(30px, 4vw, 48px)', fontWeight: 800, color: '#fff' }}>
              Meet Our <span className="text-gold-gradient">Team</span>
            </h2>
            <div className="gold-divider" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.1 }}
                style={{ textAlign: 'center' }}
              >
                <div style={{ position: 'relative', width: 140, height: 140, margin: '0 auto 20px', borderRadius: '50%', overflow: 'hidden', border: '2px solid rgba(212,175,55,0.3)' }}>
                  <img src={member.image} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'linear-gradient(to bottom, transparent, rgba(9,9,9,0.3))' }} />
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 600, color: '#fff', marginBottom: 4 }}>{member.name}</h3>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 6 }}>{member.role}</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#888' }}>{member.awards}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) { .form-grid { grid-template-columns: 1fr !important; gap: 24px !important; } }
      `}</style>
    </div>
  )
}
