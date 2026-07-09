import express from 'express'
const router = express.Router()
router.get('/', async (req, res) => {
  res.json({ events: [], message: 'Events API — connect MongoDB to populate' })
})
export default router
