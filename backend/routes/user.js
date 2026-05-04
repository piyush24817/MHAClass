const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: 'Could not load profile' });
  }
});

router.post('/restart', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.hero.level = 1;
    user.hero.xp = 0;
    user.achievements = [];
    user.history = [];

    await user.save();
    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: 'Could not restart goal' });
  }
});

module.exports = router;
