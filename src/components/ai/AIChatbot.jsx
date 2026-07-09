import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react'

const QUICK_QUESTIONS = [
  'What are your opening hours?',
  'How do I make a reservation?',
  'Do you have vegetarian options?',
  'Where are you located?',
  'What is the dress code?',
]

const BOT_RESPONSES = {
  'opening hours': '🕐 We\'re open:\n• Mon–Thu: 12:00 PM – 10:00 PM\n• Fri–Sat: 12:00 PM – 11:30 PM\n• Sunday: 11:00 AM – 9:00 PM',
  'reservation': '📅 You can reserve a table through our Reservations page, or call us at +1 (212) 555-9876. We recommend booking 2–3 days in advance for weekends.',
  'vegetarian': '🌿 Absolutely! We offer a dedicated vegetarian menu including our Garden Truffle Salad, Burrata Caprese, Black Truffle Pasta, and seasonal specials. Just let us know any dietary needs when booking.',
  'location': '📍 We\'re located at 42 Elegance Boulevard, Luxury Quarter, New York, NY 10001. We offer complimentary valet parking.',
  'dress code': '👔 We have a smart-casual to formal dress code. We ask guests to avoid sportswear and flip-flops. Business casual or cocktail attire is preferred for evenings.',
  'allergen': '⚠️ We accommodate all major allergens. Please inform us of any allergies during reservation or on arrival, and our chef will prepare a safe, personalized menu for you.',
  'parking': '🚗 We offer complimentary valet parking from 6:00 PM on weekdays and from 12:00 PM on weekends. Street parking is also available nearby.',
  'events': '🎉 We host weekly Wine & Jazz Evenings (Fridays), Chef\'s Table experiences (Saturdays), and private events year-round. Visit our Events page to learn more.',
  'wine': '🍷 Our sommelier has curated an exceptional wine list featuring over 200 labels from Bordeaux, Burgundy, Napa Valley, and Tuscany. Wine pairing menus are also available.',
  'price': '💰 Our tasting menu starts at $185 per person. Starters from $28, mains from $85, desserts from $24. We also offer a 5-course prix-fixe at $225 per person.',
  'chef': '👨‍🍳 Our Executive Chef Marcus Dubois holds 3 Michelin Stars and brings 25+ years of culinary experience from Lyon, Tokyo, and New York.',
  'menu': '🍽️ We offer Starters, Soups, Salads, Steaks, Seafood, Pasta, Desserts, Cocktails, and an extensive Wine list. Visit our Menu page to explore all dishes.',
}

function getResponse(input) {
  const lower = input.toLowerCase()
  for (const [key, resp] of Object.entries(BOT_RESPONSES)) {
    if (lower.includes(key)) return resp
  }
  return '✨ Thank you for your question! For personalized assistance, please call us at +1 (212) 555-9876 or email dining@dineinview.com. Our team is available daily from 10:00 AM.'
}

function Message({ msg }) {
  const isBot = msg.role === 'bot'
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        display: 'flex',
        gap: 10,
        flexDirection: isBot ? 'row' : 'row-reverse',
        marginBottom: 16,
      }}
    >
      <div style={{
        width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
        background: isBot ? 'linear-gradient(135deg, #D4AF37, #F5D77B)' : 'rgba(255,255,255,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: isBot ? 'none' : '1px solid rgba(255,255,255,0.1)',
      }}>
        {isBot ? <Bot size={16} color="#090909" /> : <User size={14} color="#ccc" />}
      </div>
      <div style={{
        maxWidth: '80%',
        padding: '12px 16px',
        borderRadius: isBot ? '4px 16px 16px 16px' : '16px 4px 16px 16px',
        background: isBot ? 'rgba(29,29,29,0.9)' : 'rgba(212,175,55,0.12)',
        border: `1px solid ${isBot ? 'rgba(212,175,55,0.12)' : 'rgba(212,175,55,0.25)'}`,
        fontFamily: "'Inter', sans-serif",
        fontSize: 13,
        color: isBot ? 'rgba(255,255,255,0.85)' : '#fff',
        lineHeight: 1.6,
        whiteSpace: 'pre-wrap',
      }}>
        {msg.text}
      </div>
    </motion.div>
  )
}

export default function AIChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'bot', text: '✨ Welcome to DineInView! I\'m your personal dining assistant.\n\nAsk me about reservations, our menu, hours, parking, events, or anything else!' },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const sendMessage = async (text) => {
    const userMsg = text || input.trim()
    if (!userMsg) return
    setInput('')
    setMessages(m => [...m, { role: 'user', text: userMsg }])
    setTyping(true)
    await new Promise(r => setTimeout(r, 900 + Math.random() * 600))
    setTyping(false)
    setMessages(m => [...m, { role: 'bot', text: getResponse(userMsg) }])
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="chatbot-widget">
      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="chatbot-window"
            style={{ display: 'flex', flexDirection: 'column', background: '#0C0C0C' }}
          >
            {/* Header */}
            <div style={{
              padding: '16px 20px',
              background: 'linear-gradient(135deg, rgba(20,20,20,0.97), rgba(29,29,29,0.97))',
              borderBottom: '1px solid rgba(212,175,55,0.12)',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: 'linear-gradient(135deg, #D4AF37, #F5D77B)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Bot size={20} color="#090909" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 600, color: '#fff' }}>
                  DineInView Assistant
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80' }} />
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, letterSpacing: '1px', color: '#888' }}>Online · Responds instantly</span>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', padding: 4 }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px 16px', maxHeight: 340 }}>
              {messages.map((msg, i) => <Message key={i} msg={msg} />)}
              {typing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ display: 'flex', gap: 10, alignItems: 'center' }}
                >
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #D4AF37, #F5D77B)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Bot size={16} color="#090909" />
                  </div>
                  <div style={{ padding: '12px 16px', borderRadius: '4px 16px 16px 16px', background: 'rgba(29,29,29,0.9)', border: '1px solid rgba(212,175,55,0.12)', display: 'flex', gap: 4, alignItems: 'center' }}>
                    {[0, 1, 2].map(i => (
                      <motion.div
                        key={i}
                        animate={{ y: [-2, 2, -2] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                        style={{ width: 5, height: 5, borderRadius: '50%', background: '#D4AF37' }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick questions */}
            <div style={{ padding: '10px 16px', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
              <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4 }}>
                {QUICK_QUESTIONS.map(q => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    style={{
                      whiteSpace: 'nowrap',
                      fontFamily: "'Poppins', sans-serif", fontSize: 10,
                      letterSpacing: '1px', padding: '5px 12px', borderRadius: 40,
                      border: '1px solid rgba(212,175,55,0.2)',
                      background: 'rgba(212,175,55,0.05)',
                      color: 'rgba(212,175,55,0.8)',
                      cursor: 'pointer', transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(212,175,55,0.5)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(212,175,55,0.2)'}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div style={{
              padding: '12px 16px 16px',
              display: 'flex', gap: 10, alignItems: 'flex-end',
              borderTop: '1px solid rgba(255,255,255,0.04)',
            }}>
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask anything about DineInView..."
                className="luxury-input"
                rows={1}
                style={{
                  flex: 1, resize: 'none', fontSize: 13,
                  maxHeight: 80, overflowY: 'auto',
                }}
              />
              <button
                onClick={() => sendMessage()}
                style={{
                  width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                  background: input.trim() ? 'linear-gradient(135deg, #D4AF37, #F5D77B)' : 'rgba(255,255,255,0.06)',
                  border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.3s',
                }}
              >
                <Send size={16} color={input.trim() ? '#090909' : '#555'} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        style={{
          width: 56, height: 56, borderRadius: '50%',
          background: open ? '#1D1D1D' : 'linear-gradient(135deg, #D4AF37, #F5D77B)',
          border: open ? '1px solid rgba(212,175,55,0.4)' : 'none',
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: open ? '0 4px 20px rgba(0,0,0,0.5)' : '0 8px 32px rgba(212,175,55,0.4)',
          transition: 'all 0.3s ease',
        }}
        aria-label="Open AI chat assistant"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={22} color="#D4AF37" />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <Sparkles size={22} color="#090909" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Notification dot */}
      {!open && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          style={{
            position: 'absolute', top: 0, right: 0,
            width: 14, height: 14, borderRadius: '50%',
            background: '#4ade80',
            border: '2px solid #090909',
          }}
        />
      )}
    </div>
  )
}
