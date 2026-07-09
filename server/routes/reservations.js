import express from 'express'
import Reservation from '../models/Reservation.js'

const router = express.Router()

// POST /api/reservations
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, date, time, guests, occasion, specialRequest } = req.body

    if (!name || !email || !date || !time || !guests)
      return res.status(400).json({ error: 'Name, email, date, time, and guests are required' })

    // Mock user ID for now (would use JWT middleware in production)
    const mockUserId = '000000000000000000000001'

    const reservation = await Reservation.create({
      user: mockUserId,
      name, email, phone, date, time, guests,
      occasion, specialRequest,
    })

    res.status(201).json({
      message: 'Reservation created successfully',
      reservation: {
        _id: reservation._id,
        confirmationCode: reservation.confirmationCode,
        date: reservation.date,
        time: reservation.time,
        guests: reservation.guests,
        status: reservation.status,
      },
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// GET /api/reservations — admin
router.get('/', async (req, res) => {
  try {
    const { status, date } = req.query
    const filter = {}
    if (status) filter.status = status
    if (date) filter.date = { $gte: new Date(date) }

    const reservations = await Reservation.find(filter)
      .sort({ date: 1, time: 1 })
      .populate('user', 'name email')
      .lean()

    res.json({ reservations, count: reservations.length })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// PATCH /api/reservations/:id/status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
    if (!reservation) return res.status(404).json({ error: 'Reservation not found' })
    res.json(reservation)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// DELETE /api/reservations/:id
router.delete('/:id', async (req, res) => {
  try {
    await Reservation.findByIdAndDelete(req.params.id)
    res.json({ message: 'Reservation cancelled' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router
