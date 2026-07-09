import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, ChevronDown, Star, Award, Flame, Leaf } from 'lucide-react'
import IMAGES from '../assets/index'

const ALL_ITEMS = [
  // Starters
  { id: 1, name: 'Oysters Rockefeller', category: 'Starters', diet: 'Seafood', price: 38, calories: 210, rating: 5, desc: 'Six Pacific oysters, spinach, Pernod hollandaise, breadcrumbs.', image: IMAGES.appetizer, chefSpecial: false, popular: true, ingredients: ['Pacific Oysters', 'Spinach', 'Pernod', 'Hollandaise'] },
  { id: 2, name: 'Foie Gras Torchon', category: 'Starters', diet: 'Non Veg', price: 52, calories: 380, rating: 5, desc: 'Duck foie gras, brioche toast, fig jam, and Sauternes gelée.', image: IMAGES.foieGras, chefSpecial: true, popular: true, ingredients: ['Duck Foie Gras', 'Brioche', 'Fig Jam', 'Sauternes'] },
  { id: 3, name: 'Burrata Caprese', category: 'Starters', diet: 'Vegetarian', price: 28, calories: 290, rating: 5, desc: 'Fresh burrata, heirloom tomatoes, basil oil, aged balsamic.', image: IMAGES.salad, chefSpecial: false, popular: false, ingredients: ['Burrata', 'Heirloom Tomatoes', 'Basil', 'Balsamic'] },

  // Soups
  { id: 4, name: 'French Onion Soup', category: 'Soups', diet: 'Vegetarian', price: 24, calories: 340, rating: 5, desc: 'Caramelized onion consommé, gruyère crouton, fresh thyme.', image: IMAGES.soup, chefSpecial: false, popular: true, ingredients: ['Caramelized Onion', 'Gruyère', 'Thyme', 'Baguette'] },
  { id: 5, name: 'Lobster Bisque', category: 'Soups', diet: 'Seafood', price: 32, calories: 420, rating: 5, desc: 'Creamy Maine lobster bisque, cognac cream, caviar pearls.', image: IMAGES.lobster, chefSpecial: true, popular: true, ingredients: ['Maine Lobster', 'Cognac', 'Cream', 'Caviar'] },

  // Salads
  { id: 6, name: 'Niçoise Royale', category: 'Salads', diet: 'Seafood', price: 34, calories: 310, rating: 4, desc: 'Seared yellowfin tuna, haricots verts, quail eggs, anchovies.', image: IMAGES.salad, chefSpecial: false, popular: false, ingredients: ['Yellowfin Tuna', 'Haricots Verts', 'Quail Eggs', 'Anchovies'] },
  { id: 7, name: 'Garden Truffle Salad', category: 'Salads', diet: 'Vegetarian', price: 42, calories: 180, rating: 5, desc: 'Micro greens, shaved black truffle, lemon truffle vinaigrette.', image: IMAGES.salad, chefSpecial: true, popular: false, ingredients: ['Micro Greens', 'Black Truffle', 'Lemon', 'Truffle Oil'] },

  // Steaks
  { id: 8, name: 'A5 Wagyu Ribeye', category: 'Steaks', diet: 'Non Veg', price: 185, calories: 820, rating: 5, desc: 'Japanese A5 Wagyu, herb butter, truffle fries, wine reduction.', image: IMAGES.wagyu, chefSpecial: true, popular: true, ingredients: ['A5 Wagyu', 'Herb Butter', 'Black Truffle', 'Cabernet Jus'] },
  { id: 9, name: 'Tomahawk Steak', category: 'Steaks', diet: 'Non Veg', price: 145, calories: 980, rating: 5, desc: 'Dry-aged 40oz tomahawk, bone marrow, chimichurri, roasted garlic.', image: IMAGES.tomahawk, chefSpecial: false, popular: true, ingredients: ['Tomahawk', 'Bone Marrow', 'Chimichurri', 'Roasted Garlic'] },
  { id: 10, name: 'Filet Mignon', category: 'Steaks', diet: 'Non Veg', price: 95, calories: 650, rating: 5, desc: 'Prime beef tenderloin, peppercorn sauce, asparagus, pomme purée.', image: IMAGES.steak2, chefSpecial: false, popular: true, ingredients: ['Beef Tenderloin', 'Peppercorn', 'Asparagus', 'Pomme Purée'] },

  // Seafood
  { id: 11, name: 'Whole Grilled Lobster', category: 'Seafood', diet: 'Seafood', price: 145, calories: 680, rating: 5, desc: 'Nova Scotia lobster, saffron butter, champagne beurre blanc.', image: IMAGES.lobster, chefSpecial: true, popular: true, ingredients: ['Nova Scotia Lobster', 'Saffron', 'Champagne', 'Beurre Blanc'] },
  { id: 12, name: 'Scottish Salmon', category: 'Seafood', diet: 'Seafood', price: 95, calories: 520, rating: 5, desc: 'Crispy-skin salmon, asparagus, lemon beurre blanc, dill oil.', image: IMAGES.salmon, chefSpecial: false, popular: true, ingredients: ['Scottish Salmon', 'Asparagus', 'Lemon', 'Dill'] },
  { id: 13, name: 'Seared Scallops', category: 'Seafood', diet: 'Seafood', price: 78, calories: 390, rating: 5, desc: 'Pan-seared scallops, pea purée, crispy pancetta, lemon foam.', image: IMAGES.scallops, chefSpecial: false, popular: false, ingredients: ['Scallops', 'Pea Purée', 'Pancetta', 'Lemon'] },

  // Pasta
  { id: 14, name: 'Black Truffle Pasta', category: 'Pasta', diet: 'Vegetarian', price: 115, calories: 760, rating: 5, desc: 'Hand-rolled pappardelle, Périgord black truffle, aged parmesan, gold leaf.', image: IMAGES.pasta, chefSpecial: true, popular: true, ingredients: ['Pappardelle', 'Black Truffle', 'Parmesan', 'Gold Leaf'] },
  { id: 15, name: 'Lobster Linguine', category: 'Pasta', diet: 'Seafood', price: 88, calories: 690, rating: 5, desc: 'Fresh linguine, butter-poached lobster, cherry tomatoes, basil.', image: IMAGES.pasta, chefSpecial: false, popular: false, ingredients: ['Linguine', 'Lobster', 'Cherry Tomatoes', 'Basil'] },

  // Desserts
  { id: 16, name: 'Chocolate Lava Cake', category: 'Desserts', diet: 'Vegetarian', price: 45, calories: 540, rating: 5, desc: 'Valrhona 72% dark chocolate, molten center, vanilla bean ice cream.', image: IMAGES.lavaCake, chefSpecial: true, popular: true, ingredients: ['Valrhona Chocolate', 'Vanilla Bean', 'Gold Leaf', 'Raspberry'] },
  { id: 17, name: 'Crème Brûlée', category: 'Desserts', diet: 'Vegetarian', price: 28, calories: 380, rating: 5, desc: 'Classic vanilla custard, caramelized sugar, seasonal berry compote.', image: IMAGES.dessertPlate, chefSpecial: false, popular: true, ingredients: ['Vanilla', 'Cream', 'Sugar', 'Seasonal Berries'] },

  // Drinks
  { id: 18, name: 'Artisan Cocktail', category: 'Drinks', diet: 'Non Veg', price: 32, calories: 180, rating: 5, desc: 'Seasonal hand-crafted cocktails with premium spirits and botanicals.', image: IMAGES.cocktail, chefSpecial: true, popular: true, ingredients: ['Premium Spirits', 'Botanicals', 'Edible Gold', 'Artisan Ice'] },
  { id: 19, name: 'Reserve Wine Selection', category: 'Wine', diet: 'Non Veg', price: 85, calories: 120, rating: 5, desc: 'Curated bottles from Bordeaux, Burgundy, Napa Valley, and Tuscany.', image: IMAGES.wine, chefSpecial: false, popular: true, ingredients: ['Bordeaux', 'Burgundy', 'Napa Valley', 'Tuscany'] },
]

const CATEGORIES = ['All', 'Starters', 'Soups', 'Salads', 'Steaks', 'Seafood', 'Pasta', 'Desserts', 'Drinks', 'Wine']
const DIETS = ['All', 'Vegetarian', 'Non Veg', 'Seafood', 'Chef Special', 'Popular']
const SORTS = ['Recommended', 'Price: Low to High', 'Price: High to Low', 'Rating']

function MenuCard({ item, index }) {
  const [hovered, setHovered] = useState(false)
  const [flipped, setFlipped] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="luxury-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
    >
      <div className="img-zoom-container" style={{ height: 220, position: 'relative' }}>
        <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(29,29,29,0.9), transparent)' }} />
        {item.chefSpecial && (
          <span className="badge-chef" style={{ position: 'absolute', top: 12, left: 12 }}>
            <Award size={10} /> Chef Special
          </span>
        )}
        <span style={{
          position: 'absolute', top: 12, right: 12,
          background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.1)',
          color: 'rgba(255,255,255,0.6)',
          fontFamily: "'Poppins', sans-serif", fontSize: 9, letterSpacing: '1.5px',
          textTransform: 'uppercase', padding: '3px 8px', borderRadius: 20,
        }}>
          {item.calories} cal
        </span>
        {item.popular && (
          <span style={{
            position: 'absolute', bottom: 12, right: 12,
            background: 'rgba(212,175,55,0.15)', backdropFilter: 'blur(8px)',
            border: '1px solid rgba(212,175,55,0.4)',
            color: '#D4AF37',
            fontFamily: "'Poppins', sans-serif", fontSize: 9, letterSpacing: '1.5px',
            textTransform: 'uppercase', padding: '3px 8px', borderRadius: 20,
            display: 'flex', alignItems: 'center', gap: 4,
          }}>
            <Flame size={8} /> Popular
          </span>
        )}
      </div>

      <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 600, color: '#fff', lineHeight: 1.2, flex: 1 }}>
            {item.name}
          </h3>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: '#D4AF37', marginLeft: 12, flexShrink: 0 }}>
            ${item.price}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 2, marginBottom: 10 }}>
          {Array.from({ length: item.rating }).map((_, i) => (
            <Star key={i} size={11} fill="#D4AF37" stroke="none" />
          ))}
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: '#888', marginLeft: 4 }}>({item.rating}.0)</span>
        </div>

        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#888', lineHeight: 1.65, marginBottom: 14, flex: 1 }}>
          {item.desc}
        </p>

        {/* Ingredients */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 16 }}>
          {item.ingredients.map(ing => (
            <span key={ing} style={{
              fontFamily: "'Inter', sans-serif", fontSize: 10, color: 'rgba(255,255,255,0.45)',
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              padding: '2px 8px', borderRadius: 10,
            }}>{ing}</span>
          ))}
        </div>

        <button className="btn-primary" style={{ fontSize: 11, padding: '11px 20px', justifyContent: 'center' }}>
          <span>Add to Reservation</span>
        </button>
      </div>
    </motion.div>
  )
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeDiet, setActiveDiet] = useState('All')
  const [sort, setSort] = useState('Recommended')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    let items = [...ALL_ITEMS]
    if (activeCategory !== 'All') items = items.filter(i => i.category === activeCategory)
    if (activeDiet === 'Vegetarian') items = items.filter(i => i.diet === 'Vegetarian')
    else if (activeDiet === 'Non Veg') items = items.filter(i => i.diet === 'Non Veg')
    else if (activeDiet === 'Seafood') items = items.filter(i => i.diet === 'Seafood')
    else if (activeDiet === 'Chef Special') items = items.filter(i => i.chefSpecial)
    else if (activeDiet === 'Popular') items = items.filter(i => i.popular)
    if (search) items = items.filter(i => i.name.toLowerCase().includes(search.toLowerCase()))
    if (sort === 'Price: Low to High') items.sort((a, b) => a.price - b.price)
    else if (sort === 'Price: High to Low') items.sort((a, b) => b.price - a.price)
    else if (sort === 'Rating') items.sort((a, b) => b.rating - a.rating)
    return items
  }, [activeCategory, activeDiet, sort, search])

  return (
    <div style={{ background: '#090909', minHeight: '100vh', paddingTop: 100 }}>
      {/* Header */}
      <section style={{ padding: '60px 0 48px', background: '#141414', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="container-luxury" style={{ textAlign: 'center' }}>
          <span className="section-label" style={{ justifyContent: 'center', marginBottom: 16 }}>Our Menu</span>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(40px, 6vw, 72px)',
            fontWeight: 800,
            color: '#fff',
            marginBottom: 16,
          }}>
            Culinary <span className="text-gold-gradient">Masterpieces</span>
          </h1>
          <div className="gold-divider" />
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: '#888', maxWidth: 480, margin: '16px auto 0', lineHeight: 1.8 }}>
            Every dish is a story. Every ingredient, a choice. Every plate, a work of art.
          </p>
        </div>
      </section>

      <div className="container-luxury" style={{ padding: '48px 24px' }}>
        {/* Search & Sort */}
        <div style={{ display: 'flex', gap: 16, marginBottom: 32, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
            <Search size={16} color="#D4AF37" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search dishes..."
              className="luxury-input"
              style={{ paddingLeft: 44 }}
            />
          </div>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="luxury-input luxury-select"
            style={{ width: 200 }}
          >
            {SORTS.map(s => <option key={s} value={s} style={{ background: '#1D1D1D' }}>{s}</option>)}
          </select>
        </div>

        {/* Category tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, overflowX: 'auto', paddingBottom: 8 }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: 11,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                padding: '9px 18px',
                borderRadius: 40,
                border: `1px solid ${activeCategory === cat ? '#D4AF37' : 'rgba(255,255,255,0.1)'}`,
                background: activeCategory === cat ? 'rgba(212,175,55,0.12)' : 'transparent',
                color: activeCategory === cat ? '#D4AF37' : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.3s ease',
              }}
            >{cat}</button>
          ))}
        </div>

        {/* Diet filters */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 40, flexWrap: 'wrap' }}>
          {DIETS.map(diet => (
            <button
              key={diet}
              onClick={() => setActiveDiet(diet)}
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: 10,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                padding: '6px 14px',
                borderRadius: 40,
                border: `1px solid ${activeDiet === diet ? 'rgba(212,175,55,0.6)' : 'rgba(255,255,255,0.06)'}`,
                background: activeDiet === diet ? 'rgba(212,175,55,0.1)' : 'rgba(255,255,255,0.02)',
                color: activeDiet === diet ? '#D4AF37' : 'rgba(255,255,255,0.4)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              {diet === 'Vegetarian' && <Leaf size={10} />}
              {diet === 'Chef Special' && <Award size={10} />}
              {diet === 'Popular' && <Flame size={10} />}
              {diet}
            </button>
          ))}
        </div>

        {/* Count */}
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#666', marginBottom: 28 }}>
          Showing {filtered.length} {filtered.length === 1 ? 'dish' : 'dishes'}
          {activeCategory !== 'All' && ` in ${activeCategory}`}
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 24,
        }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 0', color: '#666' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: '#888' }}>
              No dishes found. Try adjusting your filters.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
