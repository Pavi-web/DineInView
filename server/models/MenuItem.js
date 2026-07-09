import mongoose from 'mongoose'

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category: {
    type: String,
    enum: ['Starters', 'Soups', 'Salads', 'Steaks', 'Seafood', 'Pasta', 'Pizza', 'Desserts', 'Drinks', 'Wine'],
    required: true,
  },
  price: { type: Number, required: true, min: 0 },
  image: { type: String, required: true },
  ingredients: [{ type: String }],
  calories: { type: Number, default: 0 },
  rating: { type: Number, default: 5, min: 1, max: 5 },
  reviewCount: { type: Number, default: 0 },
  diet: { type: String, enum: ['Vegetarian', 'Non Veg', 'Seafood', 'Vegan'], default: 'Non Veg' },
  isChefSpecial: { type: Boolean, default: false },
  isPopular: { type: Boolean, default: false },
  isAvailable: { type: Boolean, default: true },
  allergens: [{ type: String }],
  prepTime: { type: String, default: '20-30 mins' },
  spiceLevel: { type: Number, min: 0, max: 5, default: 0 },
  badge: { type: String, default: '' },
}, { timestamps: true })

menuItemSchema.index({ category: 1, isAvailable: 1 })
menuItemSchema.index({ name: 'text', description: 'text' })

export default mongoose.model('MenuItem', menuItemSchema)
