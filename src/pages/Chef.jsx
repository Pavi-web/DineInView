import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Star, Clock, MapPin, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import IMAGES from '../assets/index'

const awards = [
  { year: '2024', title: '3 Michelin Stars', org: 'Michelin Guide' },
  { year: '2023', title: 'Best Chef Award', org: 'James Beard Foundation' },
  { year: '2022', title: 'World\'s 50 Best', org: 'Restaurant Rankings' },
  { year: '2021', title: '5 Star Dining', org: 'Forbes Travel Guide' },
  { year: '2020', title: 'Innovation Award', org: 'Culinary Arts Institute' },
]

const timeline = [
  { year: '1999', title: 'The Beginning', desc: 'Marcus Dubois opens a 12-seat bistro in Lyon, France.' },
  { year: '2004', title: 'First Michelin Star', desc: 'Recognized for exceptional cuisine and technique.' },
  { year: '2010', title: 'New York', desc: 'Opens DineInView in Manhattan\'s Flatiron District.' },
  { year: '2016', title: 'Third Michelin Star', desc: 'Joins the ultra-exclusive 3-star club worldwide.' },
  { year: '2024', title: 'World\'s Best', desc: 'Rated #3 in World\'s 50 Best Restaurants.' },
]

export default function Chef() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <div style={{ background: '#090909', minHeight: '100vh', paddingTop: 100 }}>
      {/* Hero Banner */}
      <section style={{ position: 'relative', height: 500, overflow: 'hidden' }}>
        <img src={IMAGES.chef} alt="Executive Chef Marcus Dubois" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(9,9,9,0.2), rgba(9,9,9,0.85))' }} />
        <div style={{ position: 'absolute', bottom: 60, left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}>
          <span className="section-label" style={{ justifyContent: 'center', marginBottom: 16 }}>Executive Chef</span>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 800, color: '#fff', whiteSpace: 'nowrap' }}>
            Chef <span className="text-gold-gradient">Marcus Dubois</span>
          </h1>
        </div>
      </section>

      <div className="container-luxury" style={{ padding: '80px 24px' }} ref={ref}>
        {/* Bio */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, marginBottom: 100, alignItems: 'center' }} className="form-grid">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9 }}
          >
            <span className="section-label" style={{ marginBottom: 20 }}>The Story</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, color: '#fff', marginBottom: 24, lineHeight: 1.15 }}>
              From Lyon to<br /><span className="text-gold-gradient">Three Michelin Stars</span>
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: '#888', lineHeight: 1.85, marginBottom: 20 }}>
              Born into a family of restaurateurs in Lyon, France — the culinary capital of the world — Marcus Dubois was destined for the kitchen. At 16, he began his apprenticeship under legendary chef Paul Bocuse, mastering the fundamentals of classical French cuisine.
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: '#888', lineHeight: 1.85, marginBottom: 32 }}>
              His journey took him through the finest kitchens of Tokyo, Barcelona, and New York — each city leaving an indelible mark on his culinary philosophy. Today, Chef Marcus's cuisine is a seamless fusion of French technique, Japanese precision, and globally-inspired ingredients.
            </p>
            <div style={{ padding: '20px 24px', background: 'rgba(212,175,55,0.05)', border: '1px solid rgba(212,175,55,0.15)', borderRadius: 14, marginBottom: 32 }}>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontStyle: 'italic', color: 'rgba(255,255,255,0.8)', lineHeight: 1.7 }}>
                "Cooking is not merely nourishment. It is art, language, and love — expressed on a plate."
              </p>
            </div>
            <Link to="/reservations" className="btn-primary">
              <span>Dine With the Chef</span>
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="img-zoom-container" style={{ borderRadius: 20, overflow: 'hidden', gridRow: '1 / 3' }}>
                <img src={IMAGES.chef2} alt="Chef at work" style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: 340 }} />
              </div>
              <div className="img-zoom-container" style={{ borderRadius: 20, overflow: 'hidden' }}>
                <img src={IMAGES.chefCooking} alt="Kitchen preparation" style={{ width: '100%', height: 160, objectFit: 'cover' }} />
              </div>
              <div className="img-zoom-container" style={{ borderRadius: 20, overflow: 'hidden' }}>
                <img src={IMAGES.wagyu} alt="Signature dish" style={{ width: '100%', height: 160, objectFit: 'cover' }} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Awards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ marginBottom: 100 }}
        >
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label" style={{ justifyContent: 'center', marginBottom: 16 }}>Recognition</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(30px, 4vw, 48px)', fontWeight: 800, color: '#fff' }}>
              Awards & <span className="text-gold-gradient">Accolades</span>
            </h2>
            <div className="gold-divider" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
            {awards.map((award, i) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                style={{
                  padding: '28px 24px',
                  borderRadius: 18,
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(212,175,55,0.15)',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(212,175,55,0.45)'
                  e.currentTarget.style.background = 'rgba(212,175,55,0.04)'
                  e.currentTarget.style.transform = 'translateY(-4px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(212,175,55,0.15)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
                  e.currentTarget.style.transform = 'none'
                }}
              >
                <Award size={28} color="#D4AF37" style={{ marginBottom: 12 }} />
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, color: '#fff', marginBottom: 6 }}>{award.title}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 4 }}>{award.org}</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#666' }}>{award.year}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label" style={{ justifyContent: 'center', marginBottom: 16 }}>The Journey</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(30px, 4vw, 48px)', fontWeight: 800, color: '#fff' }}>
              A Culinary <span className="text-gold-gradient">Legacy</span>
            </h2>
            <div className="gold-divider" />
          </div>
          <div style={{ position: 'relative' }}>
            {/* Line */}
            <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, background: 'linear-gradient(to bottom, transparent, rgba(212,175,55,0.3), transparent)', transform: 'translateX(-50%)' }} />
            {timeline.map((item, i) => (
              <div
                key={item.year}
                style={{
                  display: 'flex',
                  justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end',
                  marginBottom: 40,
                  position: 'relative',
                }}
              >
                {/* Center dot */}
                <div style={{
                  position: 'absolute',
                  left: '50%',
                  top: 20,
                  transform: 'translateX(-50%)',
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  background: '#D4AF37',
                  boxShadow: '0 0 12px rgba(212,175,55,0.5)',
                  zIndex: 2,
                }} />
                <div style={{
                  width: 'calc(50% - 32px)',
                  padding: '20px 24px',
                  borderRadius: 16,
                  background: 'rgba(29,29,29,0.8)',
                  border: '1px solid rgba(212,175,55,0.12)',
                }}>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: '#D4AF37' }}>{item.year}</span>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, color: '#fff', margin: '6px 0' }}>{item.title}</h4>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#888', lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .form-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </div>
  )
}
