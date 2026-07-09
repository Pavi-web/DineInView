import express from 'express'
import MenuItem from '../models/MenuItem.js'

const router = express.Router()

// GET /api/menu — list all, filterable
router.get('/', async (req, res) => {
  try {
    const { category, diet, chefSpecial, popular, search, sort } = req.query
    const filter = { isAvailable: true }

    if (category && category !== 'All') filter.category = category
    if (diet === 'Vegetarian') filter.diet = 'Vegetarian'
    else if (diet === 'Non Veg') filter.diet = 'Non Veg'
    else if (diet === 'Seafood') filter.diet = 'Seafood'
    if (chefSpecial === 'true') filter.isChefSpecial = true
    if (popular === 'true') filter.isPopular = true

    let query = MenuItem.find(filter)

    if (search) query = query.find({ $text: { $search: search } })

    if (sort === 'price-asc') query = query.sort({ price: 1 })
    else if (sort === 'price-desc') query = query.sort({ price: -1 })
    else if (sort === 'rating') query = query.sort({ rating: -1 })
    else query = query.sort({ createdAt: -1 })

    const items = await query.lean()
    res.json({ items, count: items.length })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// GET /api/menu/:id
router.get('/:id', async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id)
    if (!item) return res.status(404).json({ error: 'Menu item not found' })
    res.json(item)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// POST /api/menu — admin only
router.post('/', async (req, res) => {
  try {
    const item = await MenuItem.create(req.body)
    res.status(201).json(item)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// PATCH /api/menu/:id — admin only
router.patch('/:id', async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    if (!item) return res.status(404).json({ error: 'Item not found' })
    res.json(item)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// DELETE /api/menu/:id — admin only
router.delete('/:id', async (req, res) => {
  try {
    await MenuItem.findByIdAndDelete(req.params.id)
    res.json({ message: 'Menu item deleted' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router
