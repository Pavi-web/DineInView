import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard, UtensilsCrossed, Calendar, Image,
  CalendarDays, Users, TrendingUp, Menu, X,
  ChevronRight, LogOut, Settings, Bell, Eye
} from 'lucide-react'
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, LineElement, PointElement, ArcElement,
  Title, Tooltip, Legend, Filler
} from 'chart.js'
import { Bar, Line, Doughnut } from 'react-chartjs-2'
import IMAGES from '../../assets/index'

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler)

const chartDefaults = {
  responsive: true,
  plugins: {
    legend: { labels: { color: '#888', font: { family: 'Inter', size: 12 } } },
    tooltip: {
      backgroundColor: '#1D1D1D',
      borderColor: 'rgba(212,175,55,0.3)',
      borderWidth: 1,
      titleColor: '#fff',
      bodyColor: '#888',
    },
  },
  scales: {
    x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#888' } },
    y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#888' } },
  },
}

const navItems = [
  { icon: LayoutDashboard, label: 'Analytics', id: 'analytics' },
  { icon: Calendar, label: 'Reservations', id: 'reservations' },
  { icon: UtensilsCrossed, label: 'Menu Items', id: 'menu' },
  { icon: Image, label: 'Gallery', id: 'gallery' },
  { icon: CalendarDays, label: 'Events', id: 'events' },
  { icon: Users, label: 'Customers', id: 'customers' },
  { icon: Settings, label: 'Settings', id: 'settings' },
]

const recentReservations = [
  { name: 'Sophia Laurent', date: 'Jul 20', time: '7:30 PM', guests: 2, status: 'confirmed', table: 'Private Room' },
  { name: 'James Whitfield', date: 'Jul 22', time: '8:00 PM', guests: 4, status: 'pending', table: 'Main Hall' },
  { name: 'Elena Marchetti', date: 'Jul 23', time: '6:30 PM', guests: 6, status: 'confirmed', table: "Chef's Table" },
  { name: 'Daniel Park', date: 'Jul 24', time: '7:00 PM', guests: 2, status: 'confirmed', table: 'Table 12' },
  { name: 'Amara Osei', date: 'Jul 25', time: '8:30 PM', guests: 3, status: 'pending', table: 'Terrace' },
]

const topDishes = [
  { name: 'A5 Wagyu Ribeye', orders: 142, revenue: '$26,270', image: IMAGES.wagyu },
  { name: 'Whole Grilled Lobster', orders: 98, revenue: '$14,210', image: IMAGES.lobster },
  { name: 'Chocolate Lava Cake', orders: 87, revenue: '$3,915', image: IMAGES.lavaCake },
  { name: 'Scottish Salmon', orders: 76, revenue: '$7,220', image: IMAGES.salmon },
]

function StatusBadge({ status }) {
  const c = status === 'confirmed'
    ? { bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.3)', text: '#4ade80' }
    : { bg: 'rgba(212,175,55,0.1)', border: 'rgba(212,175,55,0.3)', text: '#D4AF37' }
  return (
    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '1.5px', textTransform: 'uppercase', padding: '4px 10px', borderRadius: 20, background: c.bg, border: `1px solid ${c.border}`, color: c.text }}>
      {status}
    </span>
  )
}

export default function AdminDashboard() {
  const [active, setActive] = useState('analytics')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [{
      label: 'Revenue ($)',
      data: [42000, 55000, 61000, 48000, 72000, 89000, 95000],
      backgroundColor: 'rgba(212,175,55,0.15)',
      borderColor: '#D4AF37',
      borderWidth: 2,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#D4AF37',
      pointRadius: 4,
    }],
  }

  const reservationsData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Reservations',
      data: [24, 18, 22, 31, 48, 62, 45],
      backgroundColor: 'rgba(212,175,55,0.7)',
      borderRadius: 6,
    }],
  }

  const categoryData = {
    labels: ['Steaks', 'Seafood', 'Pasta', 'Desserts', 'Drinks', 'Starters'],
    datasets: [{
      data: [35, 25, 18, 12, 6, 4],
      backgroundColor: ['#D4AF37', '#F5D77B', '#B8941F', '#E8C84A', '#8B6914', 'rgba(212,175,55,0.3)'],
      borderWidth: 0,
    }],
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#090909' }}>
      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div style={{ padding: '28px 20px', borderBottom: '1px solid rgba(212,175,55,0.08)' }}>
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 22 }}>🍽️</span>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, background: 'linear-gradient(135deg, #D4AF37, #F5D77B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>DineInView</span>
          </Link>
          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 9, letterSpacing: '2px', textTransform: 'uppercase', color: '#555', marginTop: 4, paddingLeft: 32 }}>Admin Panel</div>
        </div>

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
            >
              <Icon size={18} />
              {label}
              {active === id && <ChevronRight size={14} style={{ marginLeft: 'auto' }} />}
            </button>
          ))}
        </nav>

        <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(212,175,55,0.08)' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderRadius: 12, color: '#888', textDecoration: 'none', fontFamily: "'Inter', sans-serif", fontSize: 14 }}>
            <LogOut size={18} />
            Exit Admin
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="dashboard-main" style={{ flex: 1, padding: 32, overflowY: 'auto' }}>
        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: '#fff', marginBottom: 2 }}>
              {navItems.find(n => n.id === active)?.label}
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#888' }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <button style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(212,175,55,0.15)', color: '#D4AF37', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bell size={16} />
            </button>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #D4AF37, #F5D77B)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: '#090909' }}>A</div>
          </div>
        </div>

        {/* Analytics Dashboard */}
        {active === 'analytics' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {/* KPIs */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20, marginBottom: 28 }}>
              {[
                { label: 'Total Revenue', value: '$462K', change: '+18%', up: true, emoji: '💰' },
                { label: 'Reservations', value: '1,248', change: '+12%', up: true, emoji: '📅' },
                { label: 'Avg. Order', value: '$187', change: '+5%', up: true, emoji: '🍽️' },
                { label: 'Happy Guests', value: '4.9 ★', change: '98% positive', up: true, emoji: '⭐' },
              ].map(s => (
                <div key={s.label} style={{ padding: '24px', borderRadius: 20, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(212,175,55,0.1)', transition: 'all 0.3s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(212,175,55,0.3)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(212,175,55,0.1)'; e.currentTarget.style.transform = 'none' }}
                >
                  <div style={{ fontSize: 24, marginBottom: 12 }}>{s.emoji}</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: '#D4AF37', marginBottom: 4 }}>{s.value}</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#fff', marginBottom: 6 }}>{s.label}</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: s.up ? '#4ade80' : '#f87171' }}>{s.change} this month</div>
                </div>
              ))}
            </div>

            {/* Charts row */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 28 }} className="chart-grid">
              <div style={{ padding: 24, borderRadius: 20, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(212,175,55,0.1)' }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: '#fff', marginBottom: 20 }}>Revenue Overview</h3>
                <Line data={revenueData} options={{ ...chartDefaults, plugins: { ...chartDefaults.plugins, legend: { display: false } } }} />
              </div>
              <div style={{ padding: 24, borderRadius: 20, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(212,175,55,0.1)' }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: '#fff', marginBottom: 20 }}>Sales by Category</h3>
                <Doughnut data={categoryData} options={{ responsive: true, plugins: { legend: { position: 'bottom', labels: { color: '#888', font: { size: 11 } } }, tooltip: chartDefaults.plugins.tooltip } }} />
              </div>
            </div>

            {/* Reservations bar chart */}
            <div style={{ padding: 24, borderRadius: 20, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(212,175,55,0.1)', marginBottom: 28 }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: '#fff', marginBottom: 20 }}>Weekly Reservations</h3>
              <Bar data={reservationsData} options={{ ...chartDefaults, plugins: { ...chartDefaults.plugins, legend: { display: false } } }} />
            </div>

            {/* Top dishes + recent reservations */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }} className="chart-grid">
              {/* Top dishes */}
              <div style={{ padding: 24, borderRadius: 20, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(212,175,55,0.1)' }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: '#fff', marginBottom: 20 }}>Top Dishes</h3>
                {topDishes.map((d, i) => (
                  <div key={d.name} style={{ display: 'flex', gap: 14, alignItems: 'center', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: '#D4AF37', width: 24 }}>#{i + 1}</span>
                    <img src={d.image} alt={d.name} style={{ width: 44, height: 44, borderRadius: 10, objectFit: 'cover' }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#fff', fontWeight: 500 }}>{d.name}</div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: '#888' }}>{d.orders} orders</div>
                    </div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 14, fontWeight: 600, color: '#D4AF37' }}>{d.revenue}</div>
                  </div>
                ))}
              </div>

              {/* Recent reservations */}
              <div style={{ padding: 24, borderRadius: 20, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(212,175,55,0.1)' }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: '#fff', marginBottom: 20 }}>Recent Reservations</h3>
                {recentReservations.map(r => (
                  <div key={r.name} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Playfair Display', serif", fontSize: 14, color: '#D4AF37', flexShrink: 0 }}>
                      {r.name[0]}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#fff', fontWeight: 500 }}>{r.name}</div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: '#888' }}>{r.date} · {r.time} · {r.guests}p</div>
                    </div>
                    <StatusBadge status={r.status} />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Reservations management */}
        {active === 'reservations' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ padding: 24, borderRadius: 20, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(212,175,55,0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: '#fff' }}>All Reservations</h3>
                <Link to="/reservations" className="btn-primary" style={{ fontSize: 11, padding: '10px 20px' }}><span>New Booking</span></Link>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      {['Guest', 'Date', 'Time', 'Guests', 'Table', 'Status', 'Actions'].map(h => (
                        <th key={h} style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#D4AF37', padding: '12px 16px', textAlign: 'left', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {recentReservations.map(r => (
                      <tr key={r.name} style={{ transition: 'background 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <td style={{ padding: '14px 16px', fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#fff' }}>{r.name}</td>
                        <td style={{ padding: '14px 16px', fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#888' }}>{r.date}</td>
                        <td style={{ padding: '14px 16px', fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#888' }}>{r.time}</td>
                        <td style={{ padding: '14px 16px', fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#888' }}>{r.guests}</td>
                        <td style={{ padding: '14px 16px', fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#888' }}>{r.table}</td>
                        <td style={{ padding: '14px 16px' }}><StatusBadge status={r.status} /></td>
                        <td style={{ padding: '14px 16px' }}>
                          <button style={{ background: 'none', border: '1px solid rgba(212,175,55,0.2)', borderRadius: 8, padding: '6px 12px', color: '#D4AF37', cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '1px', textTransform: 'uppercase' }}>
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* Menu management */}
        {active === 'menu' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
              {topDishes.map(d => (
                <div key={d.name} className="luxury-card">
                  <div className="img-zoom-container" style={{ height: 160 }}>
                    <img src={d.image} alt={d.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '16px' }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: '#fff', marginBottom: 8 }}>{d.name}</div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button style={{ flex: 1, padding: '8px', borderRadius: 8, border: '1px solid rgba(212,175,55,0.3)', background: 'transparent', color: '#D4AF37', cursor: 'pointer', fontSize: 12 }}>Edit</button>
                      <button style={{ flex: 1, padding: '8px', borderRadius: 8, border: '1px solid rgba(239,68,68,0.3)', background: 'transparent', color: '#f87171', cursor: 'pointer', fontSize: 12 }}>Remove</button>
                    </div>
                  </div>
                </div>
              ))}
              <div style={{ borderRadius: 20, border: '2px dashed rgba(212,175,55,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 240, cursor: 'pointer', transition: 'all 0.3s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(212,175,55,0.5)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(212,175,55,0.2)'}
              >
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>+</div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#D4AF37' }}>Add New Dish</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Other tabs placeholder */}
        {!['analytics', 'reservations', 'menu'].includes(active) && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 0', color: '#888' }}>
              <div style={{ fontSize: 56, marginBottom: 20 }}>🚧</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: '#fff', marginBottom: 8 }}>
                {navItems.find(n => n.id === active)?.label} Management
              </h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#888' }}>
                This section is connected to the backend API.
              </p>
            </div>
          </motion.div>
        )}
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .chart-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
