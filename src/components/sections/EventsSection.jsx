import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import IMAGES from '../../assets/index'

const events = [
  {
    id: 1,
    name: 'Wine & Jazz Evening',
    date: 'Every Friday',
    time: '7:00 PM',
    description: 'An evening of world-class wines paired with live jazz performances in our intimate dining room.',
    price: '$120 per person',
    image: IMAGES.wineEvent,
    tag: 'Weekly',
    spots: 8,
  },
  {
    id: 2,
    name: "Chef's Table Experience",
    date: 'Saturdays',
    time: '6:30 PM',
    description: 'An exclusive 10-course tasting menu prepared tableside by our executive chef.',
    price: '$350 per person',
    image: IMAGES.chefCooking,
    tag: 'Exclusive',
    spots: 6,
  },
  {
    id: 3,
    name: 'Private Dining Soirée',
    date: 'By Appointment',
    time: 'Flexible',
    description: 'A fully private dining experience for groups — from intimate celebrations to corporate gatherings.',
    price: 'From $1,200',
    image: IMAGES.privateDining,
    tag: 'Private',
    spots: 20,
  },
  {
    id: 4,
    name: 'Corporate Gala Dinner',
    date: 'Monthly',
    time: '6:00 PM',
    description: 'Impress your clients with a curated 7-course dinner in our grand event hall.',
    price: 'From $4,500',
    image: IMAGES.corporateEvent,
    tag: 'Corporate',
    spots: 50,
  },
]

function EventCard({ event, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="luxury-card"
      style={{ display: 'flex', flexDirection: 'column' }}
    >
      {/* Image */}
      <div className="img-zoom-container" style={{ height: 220, position: 'relative' }}>
        <img
          src={event.image}
          alt={event.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          loading="lazy"
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(29,29,29,0.9), transparent)',
        }} />
        <span style={{
          position: 'absolute',
          top: 16,
          left: 16,
          fontFamily: "'Poppins', sans-serif",
          fontSize: 10,
          letterSpacing: '2px',
          textTransform: 'uppercase',
          color: '#090909',
          background: 'linear-gradient(135deg, #D4AF37, #F5D77B)',
          padding: '4px 12px',
          borderRadius: 20,
          fontWeight: 600,
        }}>
          {event.tag}
        </span>
        {/* Spots left */}
        <span style={{
          position: 'absolute',
          top: 16,
          right: 16,
          fontFamily: "'Poppins', sans-serif",
          fontSize: 10,
          letterSpacing: '1px',
          color: 'rgba(255,255,255,0.7)',
          background: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(8px)',
          padding: '4px 10px',
          borderRadius: 20,
          border: '1px solid rgba(255,255,255,0.1)',
        }}>
          {event.spots} spots
        </span>
      </div>

      {/* Content */}
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
          <Calendar size={14} color="#D4AF37" />
          <span style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: 11,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            color: '#D4AF37',
          }}>
            {event.date} · {event.time}
          </span>
        </div>

        <h3 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 20,
          fontWeight: 600,
          color: '#fff',
          marginBottom: 10,
          lineHeight: 1.3,
        }}>{event.name}</h3>

        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 13,
          color: '#888',
          lineHeight: 1.7,
          marginBottom: 20,
          flex: 1,
        }}>{event.description}</p>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 16,
          borderTop: '1px solid rgba(212,175,55,0.1)',
        }}>
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 16,
            fontWeight: 600,
            color: '#D4AF37',
          }}>{event.price}</span>
          <Link
            to="/events"
            className="btn-primary"
            style={{ fontSize: 10, padding: '10px 20px' }}
          >
            <span>Book Now</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default function EventsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section style={{ background: '#141414', padding: '120px 0' }} id="events">
      <div className="container-luxury">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: 72 }}
        >
          <span className="section-label" style={{ justifyContent: 'center', marginBottom: 20 }}>
            Upcoming Events
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(36px, 5vw, 58px)',
            fontWeight: 800,
            color: '#fff',
            marginBottom: 16,
          }}>
            Exclusive <span className="text-gold-gradient">Experiences</span>
          </h2>
          <div className="gold-divider" />
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 24,
        }}>
          {events.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          style={{ textAlign: 'center', marginTop: 56 }}
        >
          <Link to="/events" className="btn-outline">
            <span>View All Events</span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
