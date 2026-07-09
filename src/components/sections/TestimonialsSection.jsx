import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quote } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import IMAGES from '../../assets/index'

const testimonials = [
  {
    id: 1,
    name: 'Sophia Laurent',
    role: 'Food Critic, The Culinary Times',
    image: IMAGES.person1,
    rating: 5,
    review: 'An extraordinary experience that transcends dining. Every dish is a masterpiece — the Wagyu was the finest I\'ve encountered in two decades of food writing. DineInView is, quite simply, incomparable.',
    occasion: 'Tasting Menu',
  },
  {
    id: 2,
    name: 'James Whitfield',
    role: 'Travel Blogger, Luxury Passport',
    image: IMAGES.person2,
    rating: 5,
    review: 'From the moment we walked in, the atmosphere was pure magic. The service is impeccable, the wine pairing flawless, and the black truffle pasta left me speechless. This is what fine dining should be.',
    occasion: 'Anniversary Dinner',
  },
  {
    id: 3,
    name: 'Elena Marchetti',
    role: 'Executive, Fortune 500',
    image: IMAGES.person3,
    rating: 5,
    review: 'We held our corporate gala at DineInView and it exceeded every expectation. The private dining room is stunning, the food exceptional, and the team went above and beyond to make it unforgettable.',
    occasion: 'Corporate Event',
  },
  {
    id: 4,
    name: 'Daniel Park',
    role: 'Michelin Guide Contributor',
    image: IMAGES.person4,
    rating: 5,
    review: 'Chef Marcus Dubois continues to push the boundaries of contemporary French cuisine with Asian influences. The Chef\'s Table is an absolute must — 10 courses of pure, emotional storytelling through food.',
    occasion: "Chef's Table",
  },
]

function TestimonialCard({ t }) {
  return (
    <div style={{
      background: 'rgba(29,29,29,0.8)',
      border: '1px solid rgba(212,175,55,0.15)',
      borderRadius: 24,
      padding: '40px 36px',
      height: '100%',
      position: 'relative',
      backdropFilter: 'blur(10px)',
    }}>
      {/* Large quote mark */}
      <div style={{
        position: 'absolute',
        top: 24,
        right: 28,
        opacity: 0.08,
      }}>
        <Quote size={80} color="#D4AF37" />
      </div>

      {/* Stars */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 24 }}>
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star key={i} size={14} fill="#D4AF37" stroke="none" />
        ))}
      </div>

      {/* Occasion tag */}
      <span style={{
        display: 'inline-block',
        fontFamily: "'Poppins', sans-serif",
        fontSize: 10,
        letterSpacing: '2px',
        textTransform: 'uppercase',
        color: '#D4AF37',
        background: 'rgba(212,175,55,0.08)',
        border: '1px solid rgba(212,175,55,0.2)',
        padding: '4px 12px',
        borderRadius: 20,
        marginBottom: 20,
      }}>{t.occasion}</span>

      {/* Review */}
      <p style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 16,
        fontStyle: 'italic',
        color: 'rgba(255,255,255,0.82)',
        lineHeight: 1.8,
        marginBottom: 32,
        position: 'relative',
      }}>"{t.review}"</p>

      {/* Divider */}
      <div style={{
        width: '100%',
        height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.3), transparent)',
        marginBottom: 24,
      }} />

      {/* Author */}
      <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
        <img
          src={t.image}
          alt={t.name}
          style={{
            width: 52,
            height: 52,
            borderRadius: '50%',
            objectFit: 'cover',
            border: '2px solid rgba(212,175,55,0.4)',
          }}
        />
        <div>
          <div style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 16,
            fontWeight: 600,
            color: '#fff',
            marginBottom: 3,
          }}>{t.name}</div>
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 12,
            color: '#888',
          }}>{t.role}</div>
        </div>
      </div>
    </div>
  )
}

export default function TestimonialsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section style={{ background: '#090909', padding: '120px 0' }} id="testimonials">
      <div className="container-luxury">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: 72 }}
        >
          <span className="section-label" style={{ justifyContent: 'center', marginBottom: 20 }}>
            Guest Experiences
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(36px, 5vw, 58px)',
            fontWeight: 800,
            color: '#fff',
            marginBottom: 16,
          }}>
            What Our Guests <span className="text-gold-gradient">Say</span>
          </h2>
          <div className="gold-divider" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1200: { slidesPerView: 3 },
            }}
            style={{ paddingBottom: 48 }}
          >
            {testimonials.map(t => (
              <SwiperSlide key={t.id} style={{ height: 'auto' }}>
                <TestimonialCard t={t} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}
