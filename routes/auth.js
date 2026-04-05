const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
  res.json({ token, user: { id: user._id, username: user.username, role: user.role } });
});

// Change password
router.post('/change-password', authenticate, async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  if (!(await req.user.comparePassword(oldPassword))) {
    return res.status(400).json({ message: 'Old password is incorrect' });
  }
  req.user.password = newPassword;
  await req.user.save();
  res.json({ message: 'Password changed successfully' });
});

module.exports = router;