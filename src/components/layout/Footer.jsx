
import { Link } from 'react-router-dom'
// import { Instagram, Facebook, Linkedin, MapPin, Phone, Mail, Clock } from 'lucide-react'
import { useState } from 'react'

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'Reservations', path: '/reservations' },
  { label: 'Chef', path: '/chef' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Events', path: '/events' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

// const socialLinks = [
//   { icon: Instagram, label: 'Instagram', href: '#' },
//   { icon: Facebook, label: 'Facebook', href: '#' },
//   { icon: Linkedin, label: 'LinkedIn', href: '#' },
// ]

export default function Footer() {
  const [email, setEmail] = useState('')

  return (
    <footer style={{
      background: '#0C0C0C',
      borderTop: '1px solid rgba(212,175,55,0.12)',
      paddingTop: 80,
    }}>
      <div className="container-luxury">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 48,
          paddingBottom: 64,
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #D4AF37, #F5D77B)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
              }}>🍽️</div>
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 24,
                fontWeight: 700,
                background: 'linear-gradient(135deg, #D4AF37, #F5D77B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>DineInView</span>
            </div>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              lineHeight: 1.8,
              color: '#888',
              marginBottom: 24,
            }}>
              Where culinary artistry meets timeless elegance. Every dish tells a story, every moment becomes a memory.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              {/* {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    border: '1px solid rgba(212,175,55,0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#D4AF37',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(212,175,55,0.12)'
                    e.currentTarget.style.borderColor = '#D4AF37'
                    e.currentTarget.style.transform = 'translateY(-3px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.style.borderColor = 'rgba(212,175,55,0.25)'
                    e.currentTarget.style.transform = 'none'
                  }}
                >
                  <Icon size={16} />
                </a>
              ))} */}
              {/* Pinterest */}
              <a
                href="#"
                aria-label="Pinterest"
                style={{
                  width: 40, height: 40, borderRadius: '50%',
                  border: '1px solid rgba(212,175,55,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#D4AF37', transition: 'all 0.3s ease', textDecoration: 'none',
                  fontWeight: 700, fontSize: 14,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(212,175,55,0.12)'
                  e.currentTarget.style.borderColor = '#D4AF37'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.borderColor = 'rgba(212,175,55,0.25)'
                }}
              >
                P
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 18,
              fontWeight: 600,
              color: '#fff',
              marginBottom: 24,
            }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {quickLinks.map(link => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    style={{
                      textDecoration: 'none',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 14,
                      color: '#888',
                      transition: 'color 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                    onMouseEnter={e => e.target.style.color = '#D4AF37'}
                    onMouseLeave={e => e.target.style.color = '#888'}
                  >
                    <span style={{ color: '#D4AF37', fontSize: 10 }}>›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h4 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 18,
              fontWeight: 600,
              color: '#fff',
              marginBottom: 24,
            }}>Visit Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <MapPin size={16} color="#D4AF37" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#888', lineHeight: 1.6 }}>
                  42 Elegance Boulevard,<br />Luxury Quarter, New York, NY 10001
                </span>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Phone size={16} color="#D4AF37" />
                <a href="tel:+12125559876" style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#888', textDecoration: 'none' }}>
                  +1 (212) 555-9876
                </a>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Mail size={16} color="#D4AF37" />
                <a href="mailto:dining@dineinview.com" style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#888', textDecoration: 'none' }}>
                  dining@dineinview.com
                </a>
              </div>
            </div>

            <div style={{ marginTop: 24 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
                <Clock size={14} color="#D4AF37" />
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37' }}>
                  Opening Hours
                </span>
              </div>
              {[
                { day: 'Mon – Thu', hours: '12:00 PM – 10:00 PM' },
                { day: 'Fri – Sat', hours: '12:00 PM – 11:30 PM' },
                { day: 'Sunday', hours: '11:00 AM – 09:00 PM' },
              ].map(({ day, hours }) => (
                <div key={day} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#888', fontFamily: "'Inter', sans-serif", marginBottom: 6 }}>
                  <span>{day}</span>
                  <span style={{ color: 'rgba(255,255,255,0.6)' }}>{hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 18,
              fontWeight: 600,
              color: '#fff',
              marginBottom: 12,
            }}>Stay Connected</h4>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#888', marginBottom: 20, lineHeight: 1.7 }}>
              Subscribe for exclusive dining experiences, seasonal menus, and private events.
            </p>
            <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Your email address"
                className="luxury-input"
                style={{ fontSize: 13 }}
              />
              <button type="submit" className="btn-primary" style={{ justifyContent: 'center', fontSize: 12 }}>
                <span>Subscribe</span>
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(212,175,55,0.1)',
          paddingTop: 28,
          paddingBottom: 28,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 16,
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#555' }}>
            © 2026 DineInView. All rights reserved.
          </p>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, color: '#555', fontStyle: 'italic' }}>
            Crafted with passion. Served with elegance.
          </p>
        </div>
      </div>
    </footer>
  )
}
