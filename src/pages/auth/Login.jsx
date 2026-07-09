import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import IMAGES from '../../assets/index'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      toast.error('Please fill in all fields')
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    toast.success('Welcome back to DineInView!', {
      style: { background: '#1D1D1D', color: '#fff', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px' },
    })
    window.location.href = '/dashboard'
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      background: '#090909',
    }} className="auth-grid">
      {/* Left: Image */}
      <div style={{ position: 'relative', overflow: 'hidden' }} className="auth-image-panel">
        <img
          src={IMAGES.interior}
          alt="DineInView luxury interior"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(9,9,9,0.7) 0%, rgba(9,9,9,0.3) 100%)',
        }} />
        {/* Brand overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', padding: 48,
        }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>🍽️</div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: 800, color: '#fff',
            textAlign: 'center', marginBottom: 16,
          }}>
            DineInView
          </h1>
          <p className="text-gold-gradient" style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: 12, letterSpacing: '3px',
            textTransform: 'uppercase',
          }}>
            Where Luxury Meets Flavor
          </p>

          {/* Testimonial */}
          <div style={{
            marginTop: 60,
            padding: '24px 28px',
            borderRadius: 16,
            background: 'rgba(255,255,255,0.06)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(212,175,55,0.2)',
            maxWidth: 380,
            textAlign: 'center',
          }}>
            <p style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 15, fontStyle: 'italic',
              color: 'rgba(255,255,255,0.85)', lineHeight: 1.7, marginBottom: 16,
            }}>
              "An extraordinary dining experience — DineInView redefines luxury hospitality."
            </p>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#D4AF37' }}>
              — Michelin Guide 2024
            </div>
          </div>
        </div>
      </div>

      {/* Right: Form */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '48px 32px', background: '#0C0C0C',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ width: '100%', maxWidth: 400 }}
        >
          {/* Header */}
          <div style={{ marginBottom: 40 }}>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 36 }}>
                <span style={{ fontSize: 22 }}>🍽️</span>
                <span style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 20, fontWeight: 700,
                  background: 'linear-gradient(135deg, #D4AF37, #F5D77B)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                }}>DineInView</span>
              </div>
            </Link>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 800, color: '#fff', marginBottom: 8 }}>
              Welcome Back
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#888' }}>
              Sign in to access your reservations and exclusive benefits.
            </p>
          </div>

          {/* Google OAuth */}
          <button
            onClick={() => toast('Google OAuth coming soon!', { icon: '🔗' })}
            style={{
              width: '100%', padding: '14px',
              borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.04)', color: '#fff',
              fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500,
              cursor: 'pointer', display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 10, marginBottom: 24,
              transition: 'all 0.3s ease',
            }}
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
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#555' }}>or sign in with email</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} color="#555" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  placeholder="your@email.com"
                  className="luxury-input"
                  style={{ paddingLeft: 44 }}
                  required
                />
              </div>
            </div>

            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} color="#555" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                  placeholder="••••••••"
                  className="luxury-input"
                  style={{ paddingLeft: 44, paddingRight: 44 }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#555', cursor: 'pointer', padding: 0 }}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div style={{ textAlign: 'right', marginBottom: 24 }}>
              <Link to="/forgot-password" style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#D4AF37', textDecoration: 'none' }}>
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.7 : 1 }}
            >
              <span>{loading ? 'Signing In...' : 'Sign In'}</span>
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#666', textAlign: 'center', marginTop: 28 }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#D4AF37', textDecoration: 'none', fontWeight: 500 }}>
              Create one
            </Link>
          </p>

          {/* Demo credentials */}
          <div style={{
            marginTop: 32, padding: '14px 16px', borderRadius: 12,
            background: 'rgba(212,175,55,0.04)', border: '1px solid rgba(212,175,55,0.12)',
          }}>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 8 }}>
              Demo Credentials
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#888' }}>
              Email: <code style={{ color: '#bbb' }}>demo@dineinview.com</code><br />
              Password: <code style={{ color: '#bbb' }}>demo1234</code>
            </p>
          </div>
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
