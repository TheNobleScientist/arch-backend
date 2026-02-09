const express = require('express');
const router = express.Router();
const MarketItem = require('../models/MarketItem');

// GET all items
router.get('/', async (req, res) => {
  try {
    const items = await MarketItem.find().populate('seller', 'name role');
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new item
router.post('/', async (req, res) => {
  const item = new MarketItem({
    title: req.body.title,
    price: req.body.price,
    category: req.body.category,
    seller: req.body.sellerId // In real app, get ID from JWT token
  });

  try {
    const newItem = await item.save();
    res.status(201).json(newItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
