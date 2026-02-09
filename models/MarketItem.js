const mongoose = require('mongoose');

const MarketItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image: { type: String }, // URL to image
  description: { type: String },
  seller: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'User',
      required: true 
  },
  status: { type: String, default: 'Available' }, // Available, Sold
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('MarketItem', MarketItemSchema);
