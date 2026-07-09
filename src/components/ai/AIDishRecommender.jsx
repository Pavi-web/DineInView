import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, ChevronDown, Loader, Star, DollarSign, Flame, Leaf, X } from 'lucide-react'
import IMAGES from '../../assets/index'

const OPTIONS = {
  budget: ['Under $50', '$50–$100', '$100–$200', '$200+', 'No limit'],
  diet: ['No preference', 'Vegetarian', 'Seafood only', 'Meat lover', 'Vegan'],
  spice: ['Mild', 'Medium', 'Spicy', 'Very Spicy'],
  calories: ['Light (under 400)', 'Moderate (400–700)', 'Indulgent (700+)', 'No limit'],
  mood: ['Celebratory', 'Romantic', 'Business dinner', 'Comfort food', 'Adventurous', 'Healthy'],
}

const RECOMMENDATIONS = {
  'Celebratory': [
    { name: 'A5 Wagyu Ribeye', price: '$185', image: IMAGES.wagyu, desc: 'The ultimate celebration dish — melt-in-your-mouth perfection.', rating: 5 },
    { name: 'Whole Grilled Lobster', price: '$145', image: IMAGES.lobster, desc: 'Elegant, showstopping, and worthy of every special occasion.', rating: 5 },
    { name: 'Chocolate Lava Cake', price: '$45', image: IMAGES.lavaCake, desc: 'End on a high note with molten gold-dusted chocolate.', rating: 5 },
  ],
  'Romantic': [
    { name: 'Seared Scallops', price: '$78', image: IMAGES.salmon, desc: 'Intimate, delicate, and beautifully presented for two.', rating: 5 },
    { name: 'Black Truffle Pasta', price: '$115', image: IMAGES.pasta, desc: 'Luxuriously aromatic, perfect for a candlelit evening.', rating: 5 },
    { name: 'Artisan Cocktail', price: '$32', image: IMAGES.cocktail, desc: 'Start the evening with a signature craft cocktail.', rating: 5 },
  ],
  'Vegetarian': [
    { name: 'Garden Truffle Salad', price: '$42', image: IMAGES.salad, desc: 'Micro greens with shaved black truffle — elegant and light.', rating: 5 },
    { name: 'Black Truffle Pasta', price: '$115', image: IMAGES.pasta, desc: 'Our finest vegetarian showstopper — pure indulgence.', rating: 5 },
    { name: 'Burrata Caprese', price: '$28', image: IMAGES.appetizer, desc: 'Fresh and vibrant — the perfect starter.', rating: 4 },
  ],
}

function getRecommendations(form) {
  const key = form.mood || form.diet
  return RECOMMENDATIONS[key] || RECOMMENDATIONS['Celebratory']
}

function SelectField({ label, options, value, onChange, icon: Icon }) {
  return (
    <div>
      <label style={{
        display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10,
        fontFamily: "'Poppins', sans-serif", fontSize: 11,
        letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37',
      }}>
        {Icon && <Icon size={14} />}
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          className="luxury-input luxury-select"
          style={{ width: '100%' }}
        >
          <option value="" style={{ background: '#1D1D1D' }}>Select {label.toLowerCase()}</option>
          {options.map(o => (
            <option key={o} value={o} style={{ background: '#1D1D1D' }}>{o}</option>
          ))}
        </select>
      </div>
    </div>
  )
}

function RecommendationCard({ dish, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.6 }}
      className="luxury-card"
    >
      <div className="img-zoom-container" style={{ height: 200 }}>
        <img src={dish.image} alt={dish.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(29,29,29,0.95), transparent)' }} />
        <div style={{ position: 'absolute', top: 12, right: 12 }}>
          <span className="ai-tag"><Sparkles size={10} /> AI Pick</span>
        </div>
      </div>
      <div style={{ padding: '20px 22px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 600, color: '#fff' }}>{dish.name}</h3>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: '#D4AF37' }}>{dish.price}</span>
        </div>
        <div style={{ display: 'flex', gap: 2, marginBottom: 10 }}>
          {Array.from({ length: dish.rating }).map((_, i) => (
            <Star key={i} size={12} fill="#D4AF37" stroke="none" />
          ))}
        </div>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#888', lineHeight: 1.65 }}>{dish.desc}</p>
      </div>
    </motion.div>
  )
}

export default function AIDishRecommender() {
  const [form, setForm] = useState({ budget: '', diet: '', spice: '', calories: '', mood: '' })
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setResults(null)
    await new Promise(r => setTimeout(r, 1800))
    setLoading(false)
    setResults(getRecommendations(form))
  }

  return (
    <>
      {/* Trigger button (can be placed on any page) */}
      <motion.button
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="btn-primary"
        style={{ gap: 10 }}
      >
        <Sparkles size={16} />
        <span>AI Dish Recommender</span>
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)',
              backdropFilter: 'blur(12px)', zIndex: 9000,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: 24,
            }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              style={{
                background: '#141414',
                border: '1px solid rgba(212,175,55,0.2)',
                borderRadius: 28,
                padding: 'clamp(28px, 4vw, 48px)',
                maxWidth: 720,
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
              }}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 }}>
                <div>
                  <div className="ai-tag" style={{ marginBottom: 12 }}>
                    <Sparkles size={12} /> Powered by AI
                  </div>
                  <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 800, color: '#fff', marginBottom: 8 }}>
                    Find Your Perfect <span className="text-gold-gradient">Dish</span>
                  </h2>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#888' }}>
                    Tell us your preferences and our AI will curate the perfect meal for you.
                  </p>
                </div>
                <button onClick={() => setOpen(false)} style={{ background: 'none', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '50%', width: 40, height: 40, color: '#888', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <X size={18} />
                </button>
              </div>

              {/* Form */}
              {!results ? (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }} className="ai-form-grid">
                    <SelectField label="Budget" options={OPTIONS.budget} value={form.budget} onChange={v => set('budget', v)} icon={DollarSign} />
                    <SelectField label="Diet" options={OPTIONS.diet} value={form.diet} onChange={v => set('diet', v)} icon={Leaf} />
                    <SelectField label="Spice Level" options={OPTIONS.spice} value={form.spice} onChange={v => set('spice', v)} icon={Flame} />
                    <SelectField label="Calories" options={OPTIONS.calories} value={form.calories} onChange={v => set('calories', v)} />
                  </div>

                  <div style={{ marginBottom: 32 }}>
                    <label style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 11, letterSpacing: '2px', textTransform: 'uppercase', color: '#D4AF37', marginBottom: 12 }}>
                      <Sparkles size={12} style={{ display: 'inline', marginRight: 6 }} />
                      Your Mood Tonight
                    </label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                      {OPTIONS.mood.map(m => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => set('mood', m)}
                          style={{
                            padding: '10px 20px', borderRadius: 40, cursor: 'pointer', transition: 'all 0.2s',
                            border: `1px solid ${form.mood === m ? '#D4AF37' : 'rgba(255,255,255,0.1)'}`,
                            background: form.mood === m ? 'rgba(212,175,55,0.12)' : 'transparent',
                            color: form.mood === m ? '#D4AF37' : 'rgba(255,255,255,0.6)',
                            fontFamily: "'Poppins', sans-serif", fontSize: 12,
                          }}
                        >{m}</button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={loading}
                    style={{ width: '100%', justifyContent: 'center', fontSize: 14, padding: '18px', opacity: loading ? 0.7 : 1 }}
                  >
                    {loading ? (
                      <>
                        <Loader size={18} style={{ animation: 'spin 1s linear infinite' }} />
                        <span>Curating your perfect dishes...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={18} />
                        <span>Get AI Recommendations</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: '#fff' }}>
                      Your Curated <span className="text-gold-gradient">Selection</span>
                    </h3>
                    <button
                      onClick={() => setResults(null)}
                      className="btn-outline"
                      style={{ fontSize: 11, padding: '9px 18px' }}
                    >
                      <span>Refine</span>
                    </button>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
                    {results.map((dish, i) => (
                      <RecommendationCard key={dish.name} dish={dish} index={i} />
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 600px) { .ai-form-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  )
}
