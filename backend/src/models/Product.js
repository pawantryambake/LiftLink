/**
 * @file Product.js
 * @description Full Mongoose schema for Gym shop products.
 */

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    gym: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym', required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, enum: ['Supplements', 'Equipment', 'Apparel', 'Accessories', 'Nutrition', 'Other'], default: 'Other' },
    stock: { type: Number, default: 0, min: 0 },
    image: { type: String, default: '' },
    sku: { type: String, default: '' },
    isActive: { type: Boolean, default: true },
    soldCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

productSchema.index({ gym: 1 });
productSchema.index({ category: 1 });

module.exports = mongoose.models.Product || mongoose.model('Product', productSchema);
