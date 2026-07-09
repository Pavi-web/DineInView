import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Calendar, Heart, Star, User,
  Settings, LogOut, ChevronRight, Menu, X, Clock, ArrowRight
} from 'lucide-react'
import IMAGES from '../../assets/index'

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', id: 'overview' },
  { icon: Calendar, label: 'Reservations', id: 'reservations' },
  { icon: Heart, label: 'Favourites', id: 'favourites' },
  { icon: Star, label: 'Reward Points', id: 'rewards' },
  { icon: User, label: 'Profile', id: 'profile' },
  { icon: Settings, label: 'Settings', id: 'settings' },
]

const reservations = [
  { id: 1, date: 'Jul 20, 2026', time: '7:30 PM', guests: 2, occasion: 'Anniversary', status: 'confirmed', table: 'Table 8 — Private' },
  { id: 2, date: 'Aug 5, 2026', time: '8:00 PM', guests: 4, occasion: 'Birthday', status: 'pending', table: 'Main Hall' },
  { id: 3, date: 'Jun 14, 2026', time: '6:30 PM', guests: 2, occasion: 'Valentine\'s', status: 'completed', table: 'Chef\'s Table' },
]

const favorites = [
  { name: 'A5 Wagyu Ribeye', price: '$185', image: IMAGES.wagyu },
  { name: 'Whole Grilled Lobster', price: '$145', image: IMAGES.lobster },
  { name: 'Chocolate Lava Cake', price: '$45', image: IMAGES.lavaCake },
]

function StatusBadge({ status }) {
  const colors = {
    confirmed: { bg: 'rgba(34,197,94,0.12)', border: 'rgba(34,197,94,0.3)', text: '#4ade80' },
    pending: { bg: 'rgba(212,175,55,0.12)', border: 'rgba(212,175,55,0.3)', text: '#D4AF37' },
    completed: { bg: 'rgba(148,163,184,0.12)', border: 'rgba(148,163,184,0.2)', text: '#94a3b8' },
  }
  const c = colors[status] || colors.pending
  return (
    <span style={{
      fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '1.5px',
      textTransform: 'uppercase', padding: '4px 10px', borderRadius: 20,
      background: c.bg, border: `1px solid ${c.border}`, color: c.text,
    }}>{status}</span>
  )
}

export default function UserDashboard() {
  const [active, setActive] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#090909' }}>
      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`} style={{ zIndex: 200 }}>
        <div style={{ padding: '28px 20px', borderBottom: '1px solid rgba(212,175,55,0.08)' }}>
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 22 }}>🍽️</span>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, background: 'linear-gradient(135deg, #D4AF37, #F5D77B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>DineInView</span>
          </Link>
        </div>

        {/* Profile */}
        <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(212,175,55,0.08)' }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <img src={IMAGES.person2} alt="User" style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(212,175,55,0.3)' }} />
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 600, color: '#fff' }}>James Whitfield</div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#D4AF37' }}>Gold Member</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding: '16px 12px', flex: 1 }}>
          {navItems.map(({ icon: Icon, label, id }) => (
            <button
              key={id}
              onClick={() => { setActive(id); setSidebarOpen(false) }}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 16px', borderRadius: 12, border: 'none', cursor: 'pointer',
                background: active === id ? 'rgba(212,175,55,0.1)' : 'transparent',
                color: active === id ? '#D4AF37' : '#888',
                marginBottom: 4, transition: 'all 0.2s ease',
                fontFamily: "'Inter', sans-serif", fontSize: 14,
              }}
              onMouseEnter={e => { if (active !== id) e.currentTarget.style.color = '#ccc' }}
              onMouseLeave={e => { if (active !== id) e.currentTarget.style.color = '#888' }}
            >
              <Icon size={18} />
              {label}
              {active === id && <ChevronRight size={14} style={{ marginLeft: 'auto' }} />}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(212,175,55,0.08)' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderRadius: 12, color: '#888', textDecoration: 'none', fontFamily: "'Inter', sans-serif", fontSize: 14, transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#ccc'}
            onMouseLeave={e => e.currentTarget.style.color = '#888'}
          >
            <LogOut size={18} />
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="dashboard-main" style={{ flex: 1, padding: 32 }}>
        {/* Mobile header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="mobile-menu-toggle"
            style={{ display: 'none', background: 'none', border: '1px solid rgba(212,175,55,0.3)', borderRadius: 8, padding: '8px', color: '#D4AF37', cursor: 'pointer' }}
          >
            <Menu size={20} />
          </button>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: '#fff' }}>
            {navItems.find(n => n.id === active)?.label}
          </h2>
          <Link to="/reservations" className="btn-primary" style={{ fontSize: 11, padding: '10px 20px' }}>
            <span>New Reservation</span>
          </Link>
        </div>

        {/* Overview */}
        {active === 'overview' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20, marginBottom: 32 }}>
              {[
                { label: 'Total Visits', value: '12', sub: 'Since joining', emoji: '🍽️' },
                { label: 'Reward Points', value: '2,840', sub: 'Gold status', emoji: '⭐' },
                { label: 'Upcoming', value: '2', sub: 'Reservations', emoji: '📅' },
                { label: 'Favourites', value: '3', sub: 'Saved dishes', emoji: '❤️' },
              ].map(s => (
                <div key={s.label} style={{ padding: '24px', borderRadius: 20, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(212,175,55,0.12)' }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{s.emoji}</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: '#D4AF37', marginBottom: 4 }}>{s.value}</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#fff', marginBottom: 2 }}>{s.label}</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: '#666' }}>{s.sub}</div>
                </div>
              ))}
            </div>

            {/* Upcoming Reservations */}
            <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(212,175,55,0.1)', borderRadius: 20, padding: 28, marginBottom: 24 }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: '#fff', marginBottom: 20 }}>Upcoming Reservations</h3>
              {reservations.filter(r => r.status !== 'completed').map(r => (
                <div key={r.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', flexWrap: 'wrap', gap: 12 }}>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>📅</div>
                    <div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#fff', fontWeight: 500 }}>{r.date} · {r.time}</div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#888' }}>{r.guests} guests · {r.table} · {r.occasion}</div>
                    </div>
                  </div>
                  <StatusBadge status={r.status} />
                </div>
              ))}
            </div>

            {/* Reward progress */}
            <div style={{ background: 'rgba(212,175,55,0.04)', border: '1px solid rgba(212,175,55,0.15)', borderRadius: 20, padding: 28 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: '#fff' }}>Reward Progress</h3>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: '#D4AF37' }}>2,840 pts</span>
              </div>
              <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.06)', marginBottom: 8 }}>
                <div style={{ height: '100%', width: '57%', borderRadius: 3, background: 'linear-gradient(90deg, #D4AF37, #F5D77B)', boxShadow: '0 0 8px rgba(212,175,55,0.4)' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#888' }}>
                <span>Gold Member: 2,840 / 5,000 pts</span>
                <span>Platinum: 2,160 pts away</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Reservations tab */}
        {active === 'reservations' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {reservations.map(r => (
                <div key={r.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px', borderRadius: 16, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(212,175,55,0.1)', flexWrap: 'wrap', gap: 12 }}>
                  <div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: '#fff', fontWeight: 600, marginBottom: 4 }}>{r.occasion}</div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#888' }}>{r.date} · {r.time} · {r.guests} guests · {r.table}</div>
                  </div>
                  <StatusBadge status={r.status} />
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Favourites tab */}
        {active === 'favourites' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
              {favorites.map(f => (
                <div key={f.name} className="luxury-card" style={{ cursor: 'pointer' }}>
                  <div className="img-zoom-container" style={{ height: 180 }}>
                    <img src={f.image} alt={f.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: '#fff', marginBottom: 4 }}>{f.name}</div>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: '#D4AF37', fontWeight: 700 }}>{f.price}</div>
                    </div>
                    <Heart size={20} color="#D4AF37" fill="#D4AF37" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Rewards tab */}
        {active === 'rewards' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ textAlign: 'center', padding: '48px 0' }}>
              <div style={{ fontSize: 64, marginBottom: 20 }}>⭐</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, color: '#fff', marginBottom: 8 }}>Gold Member</h3>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, fontWeight: 800, color: '#D4AF37', marginBottom: 24 }}>2,840 Points</div>
              <div style={{ maxWidth: 400, margin: '0 auto' }}>
                <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.06)', marginBottom: 12 }}>
                  <div style={{ height: '100%', width: '57%', borderRadius: 4, background: 'linear-gradient(90deg, #D4AF37, #F5D77B)', boxShadow: '0 0 10px rgba(212,175,55,0.4)' }} />
                </div>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#888' }}>2,160 points until Platinum status</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Profile/Settings */}
        {(active === 'profile' || active === 'settings') && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="glass-gold" style={{ borderRadius: 20, padding: 36, maxWidth: 560 }}>
              <div style={{ display: 'flex', gap: 20, alignItems: 'center', marginBottom: 32 }}>
                <img src={IMAGES.person2} alt="Profile" style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', border: '3px solid rgba(212,175,55,0.4)' }} />
                <div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: '#fff' }}>James Whitfield</h3>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#D4AF37' }}>Gold Member since 2023</div>
                </div>
              </div>
              {['Full Name', 'Email Address', 'Phone Number', 'Dietary Preferences'].map(field => (
                <div key={field} style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>{field}</label>
                  <input className="luxury-input" defaultValue={field === 'Full Name' ? 'James Whitfield' : field === 'Email Address' ? 'james@example.com' : ''} placeholder={`Enter ${field.toLowerCase()}`} />
                </div>
              ))}
              <button className="btn-primary" style={{ marginTop: 8 }}><span>Save Changes</span></button>
            </div>
          </motion.div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-toggle { display: flex !important; }
        }
      `}</style>
    </div>
  )
}
