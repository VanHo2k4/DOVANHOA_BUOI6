const express = require('express');
const Product = require('../models/Product');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Get all products - public
router.get('/', async (req, res) => {
  const products = await Product.find().populate('createdBy', 'username');
  res.json(products);
});

// Create product - mod, admin
router.post('/', authenticate, authorize('mod', 'admin'), async (req, res) => {
  const product = new Product({ ...req.body, createdBy: req.user._id });
  await product.save();
  res.status(201).json(product);
});

// Update product - mod, admin
router.put('/:id', authenticate, authorize('mod', 'admin'), async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

// Delete product - admin only
router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product deleted' });
});

module.exports = router;