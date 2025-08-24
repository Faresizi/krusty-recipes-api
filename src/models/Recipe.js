const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, enum: ['Burger', 'Drink', 'Snack', 'Other'], default: 'Other' },
    description: { type: String, default: '' },
    secret: { type: Boolean, default: false } // example flag
  },
  { timestamps: true }
);

module.exports = mongoose.model('Recipe', recipeSchema);
