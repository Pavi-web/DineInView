import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Toaster } from 'react-hot-toast'

// Layout
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import LoadingScreen from './components/layout/LoadingScreen'
import ScrollProgress from './components/animations/ScrollProgress'
import CustomCursor from './components/animations/CustomCursor'
import AIChatbot from './components/ai/AIChatbot'

// Pages
import Home from './pages/Home'
import Menu from './pages/Menu'
import Reservations from './pages/Reservations'
import Chef from './pages/Chef'
import Gallery from './pages/Gallery'
import Events from './pages/Events'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import UserDashboard from './pages/dashboard/UserDashboard'
import AdminDashboard from './pages/dashboard/AdminDashboard'

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.3 } },
}

function AnimatedRoutes() {
  const location = useLocation()
  const noFooter = ['/dashboard', '/admin']
  const hideFooter = noFooter.some(p => location.pathname.startsWith(p))

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/chef" element={<Chef />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/events" element={<Events />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          {/* 404 */}
          <Route path="*" element={
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#090909', paddingTop: 80 }}>
              <div style={{ fontSize: 80, marginBottom: 24 }}>🍽️</div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(48px, 6vw, 80px)', fontWeight: 800, color: '#fff', marginBottom: 16 }}>
                404
              </h1>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: '#888', marginBottom: 32 }}>
                This page doesn't exist — but our menu does.
              </p>
              <a href="/" className="btn-primary"><span>Back to Home</span></a>
            </div>
          } />
        </Routes>
        {!hideFooter && <Footer />}
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <CustomCursor />
      <ScrollProgress />

      <AnimatePresence>
        {loading && (
          <LoadingScreen key="loading" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && (
        <>
          <Navbar />
          <AnimatedRoutes />
          <AIChatbot />
        </>
      )}
    </BrowserRouter>
  )
}
