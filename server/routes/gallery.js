import express from 'express'
const router = express.Router()
router.get('/', async (req, res) => { res.json({ images: [] }) })
export default router
