import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, Clock, Users, ArrowRight, Star } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import IMAGES from '../assets/index'

const EVENTS = [
  {
    id: 1,
    name: 'Grand Wine Tasting',
    date: 'July 18, 2026',
    time: '7:00 PM',
    capacity: '30 guests',
    price: '$120/person',
    category: 'Wine',
    image: IMAGES.wineEvent,
    desc: 'Explore rare Burgundies and aged Bordeaux with our Master Sommelier, paired with artisan cheese and charcuterie.',
    tags: ['Wine', 'Educational', 'Premium'],
  },
  {
    id: 2,
    name: "Chef's Table Experience",
    date: 'Every Saturday',
    time: '6:30 PM',
    capacity: '6 guests',
    price: '$350/person',
    category: 'Exclusive',
    image: IMAGES.chefCooking,
    desc: 'An intimate 10-course tasting menu crafted and presented tableside by Chef Marcus Dubois himself.',
    tags: ['Exclusive', 'Tasting Menu', 'Interactive'],
  },
  {
    id: 3,
    name: 'Private Corporate Gala',
    date: 'Custom Date',
    time: 'Flexible',
    capacity: 'Up to 120',
    price: 'From $4,500',
    category: 'Corporate',
    image: IMAGES.corporateEvent,
    desc: 'Impress your team and clients with an exclusive full buyout of our grand dining hall, custom menu included.',
    tags: ['Corporate', 'Private', 'Custom'],
  },
  {
    id: 4,
    name: 'Anniversary Soirée',
    date: 'July 25, 2026',
    time: '7:30 PM',
    capacity: '2-8 guests',
    price: '$200/person',
    category: 'Romance',
    image: IMAGES.privateDining,
    desc: 'A candlelit private dining experience with roses, champagne, and a personalized 7-course menu.',
    tags: ['Romantic', 'Private', 'Bespoke'],
  },
  {
    id: 5,
    name: 'Wedding Reception Package',
    date: 'Custom Date',
    time: 'Flexible',
    capacity: 'Up to 200',
    price: 'From $12,000',
    category: 'Wedding',
    image: IMAGES.jazzEvent,
    desc: 'Say "I do" to an unforgettable wedding reception with our full-service team, florals, and custom culinary experience.',
    tags: ['Wedding', 'Full Service', 'Custom'],
  },
  {
    id: 6,
    name: 'Live Jazz & Dining',
    date: 'Every Friday',
    time: '7:00 PM',
    capacity: '50 guests',
    price: '$95/person',
    category: 'Entertainment',
    image: IMAGES.ambiance,
    desc: 'Enjoy live jazz performances by renowned artists while savoring our seasonal tasting menu.',
    tags: ['Jazz', 'Live Music', 'Seasonal'],
  },
]

function EventCard({ event }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
      className="luxury-card"
    >
      <div className="img-zoom-container" style={{ height: 240, position: 'relative' }}>
        <img src={event.image} alt={event.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(29,29,29,0.92), transparent)' }} />
        <span style={{
          position: 'absolute', top: 16, left: 16,
          fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '2px', textTransform: 'uppercase',
          color: '#090909', background: 'linear-gradient(135deg, #D4AF37, #F5D77B)',
          padding: '4px 12px', borderRadius: 20, fontWeight: 600,
        }}>{event.category}</span>
      </div>
      <div style={{ padding: '24px' }}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 14 }}>
          {[
            { icon: Calendar, val: event.date },
            { icon: Clock, val: event.time },
            { icon: Users, val: event.capacity },
          ].map(({ icon: Icon, val }) => (
            <div key={val} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <Icon size={12} color="#D4AF37" />
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#888' }}>{val}</span>
            </div>
          ))}
        </div>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 600, color: '#fff', marginBottom: 10 }}>{event.name}</h3>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#888', lineHeight: 1.7, marginBottom: 14 }}>{event.desc}</p>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 20 }}>
          {event.tags.map(tag => (
            <span key={tag} style={{ fontFamily: "'Poppins', sans-serif", fontSize: 9, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(212,175,55,0.7)', background: 'rgba(212,175,55,0.06)', border: '1px solid rgba(212,175,55,0.15)', padding: '3px 8px', borderRadius: 20 }}>
              {tag}
            </span>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(212,175,55,0.1)', paddingTop: 16 }}>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: '#D4AF37' }}>{event.price}</span>
          <button
            onClick={() => {
              toast.success(`📅 Booking request sent for: ${event.name}`, { style: { background: '#1D1D1D', color: '#fff', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px' } })
            }}
            className="btn-primary"
            style={{ fontSize: 10, padding: '10px 20px' }}
          >
            <span>Book Event</span>
            <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Events() {
  return (
    <div style={{ background: '#090909', minHeight: '100vh', paddingTop: 100 }}>
      <section style={{ padding: '60px 0 48px', background: '#141414', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="container-luxury" style={{ textAlign: 'center' }}>
          <span className="section-label" style={{ justifyContent: 'center', marginBottom: 16 }}>Private Events</span>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 800, color: '#fff', marginBottom: 16 }}>
            Exclusive <span className="text-gold-gradient">Experiences</span>
          </h1>
          <div className="gold-divider" />
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: '#888', maxWidth: 500, margin: '16px auto 0', lineHeight: 1.8 }}>
            From intimate tastings to grand celebrations, DineInView crafts moments that become memories.
          </p>
        </div>
      </section>
      <div className="container-luxury" style={{ padding: '60px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 24 }}>
          {EVENTS.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </div>
  )
}
