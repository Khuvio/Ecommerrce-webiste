const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number },
    category: {
      type: String,
      required: true,
      enum: ['Electronics', 'Fashion', 'Home', 'Beauty', 'Sports', 'Books', 'Toys', 'Other'],
    },
    brand: { type: String, trim: true },
    images: [{ url: String, alt: String }],
    sizes: [{ type: String }], // e.g. ['XS','S','M','L','XL'] or ['6','7','8','9','10']
    sizeType: { type: String, enum: ['clothing', 'shoes', 'none'], default: 'none' },
    stock: { type: Number, required: true, default: 0 },
    sold: { type: Number, default: 0 },
    ratings: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    reviews: [reviewSchema],
    featured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    tags: [String],
    sku: { type: String },
  },
  { timestamps: true }
);

productSchema.pre('save', function (next) {
  if (!this.sku) {
    this.sku = 'SKU-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);
