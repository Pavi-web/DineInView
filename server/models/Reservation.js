import mongoose from 'mongoose'

const reservationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, default: '' },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  guests: { type: Number, required: true, min: 1, max: 20 },
  occasion: { type: String, default: '' },
  specialRequest: { type: String, default: '', maxlength: 500 },
  tableNumber: { type: String, default: '' },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed', 'no-show'],
    default: 'pending',
  },
  confirmationCode: { type: String, unique: true },
  totalAmount: { type: Number, default: 0 },
  preOrders: [{ item: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' }, quantity: Number }],
  notes: { type: String, default: '' },
}, { timestamps: true })

reservationSchema.pre('save', function(next) {
  if (!this.confirmationCode) {
    this.confirmationCode = 'DIV-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 5).toUpperCase()
  }
  next()
})

reservationSchema.index({ date: 1, status: 1 })
reservationSchema.index({ user: 1, date: -1 })

export default mongoose.model('Reservation', reservationSchema)
