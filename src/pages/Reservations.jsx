import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, Clock, Users, ChevronLeft, ChevronRight, Check, Send } from 'lucide-react'
import toast from 'react-hot-toast'

const times = [
  '12:00 PM', '12:30 PM', '1:00 PM', '2:00 PM',
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM',
]

const occasions = ['Birthday', 'Anniversary', "Valentine's", 'Business', 'Proposal', 'Family', 'Other']

function CalendarWidget({ selected, onSelect }) {
  const today = new Date()
  const [month, setMonth] = useState(today.getMonth())
  const [year, setYear] = useState(today.getFullYear())

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const prevMonth = () => { if (month === 0) { setMonth(11); setYear(y => y - 1) } else setMonth(m => m - 1) }
  const nextMonth = () => { if (month === 11) { setMonth(0); setYear(y => y + 1) } else setMonth(m => m + 1) }

  const cells = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  const isPast = (d) => {
    if (!d) return false
    const date = new Date(year, month, d)
    return date < new Date(today.getFullYear(), today.getMonth(), today.getDate())
  }

  const isSelected = (d) => {
    if (!d || !selected) return false
    const sel = new Date(selected)
    return sel.getDate() === d && sel.getMonth() === month && sel.getFullYear() === year
  }

  return (
    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(212,175,55,0.15)', borderRadius: 20, padding: 24 }}>
      {/* Month nav */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <button onClick={prevMonth} style={{ background: 'none', border: '1px solid rgba(212,175,55,0.2)', borderRadius: '50%', width: 36, height: 36, color: '#D4AF37', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ChevronLeft size={16} />
        </button>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 600, color: '#fff' }}>
          {monthNames[month]} {year}
        </span>
        <button onClick={nextMonth} style={{ background: 'none', border: '1px solid rgba(212,175,55,0.2)', borderRadius: '50%', width: 36, height: 36, color: '#D4AF37', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ChevronRight size={16} />
        </button>
      </div>
      {/* Day headers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 8 }}>
        {days.map((d, i) => (
          <div key={i} style={{ textAlign: 'center', fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '1px', color: '#888', padding: '4px 0' }}>{d}</div>
        ))}
      </div>
      {/* Date cells */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
        {cells.map((d, i) => (
          <button
            key={i}
            disabled={!d || isPast(d)}
            onClick={() => d && !isPast(d) && onSelect(`${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`)}
            style={{
              aspectRatio: '1',
              borderRadius: '50%',
              border: 'none',
              background: isSelected(d) ? 'linear-gradient(135deg, #D4AF37, #F5D77B)' : 'transparent',
              color: !d || isPast(d) ? '#444' : isSelected(d) ? '#090909' : '#fff',
              cursor: !d || isPast(d) ? 'default' : 'pointer',
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: isSelected(d) ? 700 : 400,
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => { if (d && !isPast(d) && !isSelected(d)) e.target.style.background = 'rgba(212,175,55,0.1)' }}
            onMouseLeave={e => { if (!isSelected(d)) e.target.style.background = 'transparent' }}
          >
            {d || ''}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Reservations() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    date: '', time: '', guests: '2', occasion: '',
    name: '', email: '', phone: '', request: '',
  })

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const handleConfirm = () => {
    toast.success('🍽️ Reservation confirmed! Check your email for details.', {
      style: { background: '#1D1D1D', color: '#fff', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px' },
      duration: 6000,
    })
    setStep(4)
  }

  return (
    <div style={{ background: '#090909', minHeight: '100vh', paddingTop: 100 }}>
      {/* Header */}
      <section style={{ padding: '60px 0 48px', background: '#141414', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="container-luxury" style={{ textAlign: 'center' }}>
          <span className="section-label" style={{ justifyContent: 'center', marginBottom: 16 }}>Book Your Experience</span>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 800, color: '#fff', marginBottom: 16 }}>
            Reserve Your <span className="text-gold-gradient">Table</span>
          </h1>
          <div className="gold-divider" />
        </div>
      </section>

      <div className="container-luxury" style={{ padding: '60px 24px', maxWidth: 960 }}>
        {/* Step indicator */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 0, marginBottom: 56 }}>
          {['Select Date', 'Your Details', 'Confirm'].map((label, i) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: step > i + 1 ? 'linear-gradient(135deg, #D4AF37, #F5D77B)' : step === i + 1 ? 'transparent' : 'transparent',
                  border: step >= i + 1 ? '2px solid #D4AF37' : '2px solid rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: step > i + 1 ? '#090909' : step === i + 1 ? '#D4AF37' : '#555',
                  fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600,
                }}>
                  {step > i + 1 ? <Check size={18} /> : i + 1}
                </div>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '1.5px', textTransform: 'uppercase', color: step >= i + 1 ? '#D4AF37' : '#555' }}>
                  {label}
                </span>
              </div>
              {i < 2 && (
                <div style={{ width: 80, height: 1, background: step > i + 1 ? '#D4AF37' : 'rgba(255,255,255,0.1)', margin: '0 8px 24px' }} />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Date & Time */}
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginBottom: 40 }} className="form-grid">
              <CalendarWidget selected={form.date} onSelect={v => set('date', v)} />
              <div>
                {/* Time slots */}
                <div style={{ marginBottom: 24 }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: '#fff', marginBottom: 16 }}>Available Times</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                    {times.map(t => (
                      <button
                        key={t}
                        onClick={() => set('time', t)}
                        style={{
                          padding: '10px', borderRadius: 10,
                          border: `1px solid ${form.time === t ? '#D4AF37' : 'rgba(255,255,255,0.1)'}`,
                          background: form.time === t ? 'rgba(212,175,55,0.12)' : 'rgba(255,255,255,0.02)',
                          color: form.time === t ? '#D4AF37' : 'rgba(255,255,255,0.6)',
                          fontFamily: "'Poppins', sans-serif", fontSize: 11, cursor: 'pointer',
                          transition: 'all 0.2s ease',
                        }}
                      >{t}</button>
                    ))}
                  </div>
                </div>

                {/* Guests */}
                <div style={{ marginBottom: 24 }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: '#fff', marginBottom: 16 }}>Guests</h3>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {[1,2,3,4,5,6,7,8].map(n => (
                      <button
                        key={n}
                        onClick={() => set('guests', String(n))}
                        style={{
                          width: 44, height: 44, borderRadius: '50%',
                          border: `1px solid ${form.guests === String(n) ? '#D4AF37' : 'rgba(255,255,255,0.1)'}`,
                          background: form.guests === String(n) ? 'rgba(212,175,55,0.12)' : 'transparent',
                          color: form.guests === String(n) ? '#D4AF37' : 'rgba(255,255,255,0.6)',
                          fontFamily: "'Inter', sans-serif", fontSize: 14, cursor: 'pointer',
                          transition: 'all 0.2s ease',
                        }}
                      >{n}</button>
                    ))}
                  </div>
                </div>

                {/* Occasion */}
                <div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: '#fff', marginBottom: 16 }}>Occasion</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {occasions.map(o => (
                      <button
                        key={o}
                        onClick={() => set('occasion', o)}
                        style={{
                          padding: '8px 16px', borderRadius: 40,
                          border: `1px solid ${form.occasion === o ? '#D4AF37' : 'rgba(255,255,255,0.1)'}`,
                          background: form.occasion === o ? 'rgba(212,175,55,0.1)' : 'transparent',
                          color: form.occasion === o ? '#D4AF37' : 'rgba(255,255,255,0.5)',
                          fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '1px',
                          textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s ease',
                        }}
                      >{o}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <button
                onClick={() => form.date && form.time ? setStep(2) : toast.error('Please select a date and time')}
                className="btn-primary"
              >
                <span>Continue</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Personal Details */}
        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <div className="glass-gold" style={{ borderRadius: 24, padding: 40 }}>
              {/* Booking summary */}
              <div style={{ display: 'flex', gap: 24, marginBottom: 36, padding: '20px 24px', background: 'rgba(212,175,55,0.05)', borderRadius: 14, border: '1px solid rgba(212,175,55,0.15)', flexWrap: 'wrap' }}>
                {[
                  { icon: Calendar, label: 'Date', value: form.date || '—' },
                  { icon: Clock, label: 'Time', value: form.time || '—' },
                  { icon: Users, label: 'Guests', value: `${form.guests} Guests` },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <Icon size={16} color="#D4AF37" />
                    <div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#888' }}>{label}</div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#fff' }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }} className="form-grid">
                {[
                  { name: 'name', label: 'Full Name *', placeholder: 'Your full name', type: 'text' },
                  { name: 'email', label: 'Email Address *', placeholder: 'your@email.com', type: 'email' },
                  { name: 'phone', label: 'Phone Number', placeholder: '+1 (000) 000-0000', type: 'tel' },
                ].map(field => (
                  <div key={field.name}>
                    <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>
                      {field.label}
                    </label>
                    <input
                      name={field.name}
                      type={field.type}
                      value={form[field.name]}
                      onChange={e => set(field.name, e.target.value)}
                      placeholder={field.placeholder}
                      className="luxury-input"
                    />
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>
                  Special Requests
                </label>
                <textarea
                  value={form.request}
                  onChange={e => set('request', e.target.value)}
                  placeholder="Dietary requirements, allergies, special setup..."
                  className="luxury-input"
                  rows={3}
                  style={{ resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', gap: 16, justifyContent: 'space-between' }}>
                <button onClick={() => setStep(1)} className="btn-outline">Back</button>
                <button
                  onClick={() => form.name && form.email ? setStep(3) : toast.error('Please fill in required fields')}
                  className="btn-primary"
                >
                  <span>Review Reservation</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 3: Confirm */}
        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <div className="glass-gold" style={{ borderRadius: 24, padding: 40, maxWidth: 600, margin: '0 auto' }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: '#fff', marginBottom: 28, textAlign: 'center' }}>
                Confirm Your <span className="text-gold-gradient">Reservation</span>
              </h2>
              {[
                ['Name', form.name],
                ['Email', form.email],
                ['Phone', form.phone || '—'],
                ['Date', form.date],
                ['Time', form.time],
                ['Guests', `${form.guests} Guests`],
                ['Occasion', form.occasion || '—'],
                ['Special Request', form.request || '—'],
              ].map(([label, value]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid rgba(212,175,55,0.08)' }}>
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#888' }}>{label}</span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#fff' }}>{value}</span>
                </div>
              ))}
              <div style={{ display: 'flex', gap: 16, justifyContent: 'space-between', marginTop: 32 }}>
                <button onClick={() => setStep(2)} className="btn-outline">Edit</button>
                <button onClick={handleConfirm} className="btn-primary">
                  <span>Confirm Reservation</span>
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 4: Success */}
        {step === 4 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: 72, marginBottom: 24 }}>🍽️</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, fontWeight: 800, color: '#fff', marginBottom: 16 }}>
              Reservation <span className="text-gold-gradient">Confirmed!</span>
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: '#888', maxWidth: 460, margin: '0 auto 32px', lineHeight: 1.8 }}>
              Thank you, {form.name}. We look forward to hosting you on {form.date} at {form.time}. A confirmation has been sent to {form.email}.
            </p>
            <button onClick={() => { setStep(1); setForm({ date: '', time: '', guests: '2', occasion: '', name: '', email: '', phone: '', request: '' }) }} className="btn-outline">
              <span>Make Another Reservation</span>
            </button>
          </motion.div>
        )}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
