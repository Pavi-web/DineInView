import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, User, Phone, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import IMAGES from '../../assets/index'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) {
      toast.error('Passwords do not match')
      return
    }
    if (form.password.length < 8) {
      toast.error('Password must be at least 8 characters')
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    toast.success('🍽️ Account created! Welcome to DineInView.', {
      style: { background: '#1D1D1D', color: '#fff', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px' },
    })
    window.location.href = '/dashboard'
  }

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr', background: '#090909' }} className="auth-grid">
      {/* Left: image */}
      <div style={{ position: 'relative', overflow: 'hidden' }} className="auth-image-panel">
        <img src={IMAGES.privateDining} alt="Private dining at DineInView" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(9,9,9,0.75), rgba(9,9,9,0.35))' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 48 }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>🍽️</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 800, color: '#fff', textAlign: 'center', marginBottom: 20 }}>
            Join the<br /><span className="text-gold-gradient">Elite Circle</span>
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: 'rgba(255,255,255,0.7)', textAlign: 'center', lineHeight: 1.8, maxWidth: 360, marginBottom: 48 }}>
            Become a member and unlock exclusive benefits, priority reservations, and curated dining experiences.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%', maxWidth: 340 }}>
            {['Priority Reservations', 'Exclusive Events Access', 'Personalized Menu Curation', 'Reward Points Program', 'Chef\'s Table Priority'].map(benefit => (
              <div key={benefit} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'linear-gradient(135deg, #D4AF37, #F5D77B)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 10 }}>✓</div>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: 'rgba(255,255,255,0.8)' }}>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: form */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 32px', background: '#0C0C0C', overflowY: 'auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ width: '100%', maxWidth: 420 }}
        >
          <Link to="/" style={{ textDecoration: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 36 }}>
              <span style={{ fontSize: 22 }}>🍽️</span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, background: 'linear-gradient(135deg, #D4AF37, #F5D77B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>DineInView</span>
            </div>
          </Link>

          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, fontWeight: 800, color: '#fff', marginBottom: 8 }}>Create Account</h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#888', marginBottom: 32 }}>Join DineInView for an elevated dining experience.</p>

          {/* Google */}
          <button
            onClick={() => toast('Google OAuth coming soon!', { icon: '🔗' })}
            style={{ width: '100%', padding: '14px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)', color: '#fff', fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 24, transition: 'all 0.3s ease' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(212,175,55,0.4)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#555' }}>or create with email</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
          </div>

          <form onSubmit={handleSubmit}>
            {[
              { key: 'name', label: 'Full Name', placeholder: 'Your full name', type: 'text', icon: User },
              { key: 'email', label: 'Email Address', placeholder: 'your@email.com', type: 'email', icon: Mail },
              { key: 'phone', label: 'Phone (Optional)', placeholder: '+1 (000) 000-0000', type: 'tel', icon: Phone },
            ].map(({ key, label, placeholder, type, icon: Icon }) => (
              <div key={key} style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>
                  {label}
                </label>
                <div style={{ position: 'relative' }}>
                  <Icon size={16} color="#555" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }} />
                  <input type={type} value={form[key]} onChange={e => set(key, e.target.value)} placeholder={placeholder} className="luxury-input" style={{ paddingLeft: 44 }} required={key !== 'phone'} />
                </div>
              </div>
            ))}

            {[
              { key: 'password', label: 'Password', placeholder: 'Min. 8 characters' },
              { key: 'confirm', label: 'Confirm Password', placeholder: 'Repeat password' },
            ].map(({ key, label, placeholder }) => (
              <div key={key} style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>{label}</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} color="#555" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }} />
                  <input type={showPass ? 'text' : 'password'} value={form[key]} onChange={e => set(key, e.target.value)} placeholder={placeholder} className="luxury-input" style={{ paddingLeft: 44, paddingRight: 44 }} required minLength={8} />
                  {key === 'password' && (
                    <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#555', cursor: 'pointer', padding: 0 }}>
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  )}
                </div>
              </div>
            ))}

            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', cursor: 'pointer' }}>
                <input type="checkbox" required style={{ marginTop: 2, accentColor: '#D4AF37' }} />
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#888', lineHeight: 1.6 }}>
                  I agree to the{' '}
                  <span style={{ color: '#D4AF37' }}>Terms of Service</span> and{' '}
                  <span style={{ color: '#D4AF37' }}>Privacy Policy</span>
                </span>
              </label>
            </div>

            <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.7 : 1, marginBottom: 20 }}>
              <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#666', textAlign: 'center' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#D4AF37', textDecoration: 'none', fontWeight: 500 }}>Sign in</Link>
          </p>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .auth-grid { grid-template-columns: 1fr !important; }
          .auth-image-panel { display: none !important; }
        }
      `}</style>
    </div>
  )
}
