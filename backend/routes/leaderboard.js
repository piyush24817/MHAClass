const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const topUsers = await User.find()
      .sort({ 'hero.level': -1, 'hero.xp': -1 })
      .limit(10)
      .select('email hero');

    res.json({ leaderboard: topUsers.map((user) => ({
      name: user.hero.name,
      ability: user.hero.ability,
      level: user.hero.level,
      xp: user.hero.xp,
      email: user.email,
    })) });
  } catch (error) {
    res.status(500).json({ message: 'Could not load leaderboard' });
  }
});

module.exports = router;
