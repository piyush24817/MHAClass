const express = require('express');
const auth = require('../middleware/auth');
const tasksByAbility = require('../data/tasks');
const User = require('../models/User');

const router = express.Router();

const xpThreshold = (level) => 100 + level * 30;

router.get('/daily', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ tasks: tasksByAbility[user.hero.ability] || [] });
  } catch (error) {
    res.status(500).json({ message: 'Could not load daily tasks' });
  }
});

router.get('/all', auth, (req, res) => {
  res.json({ tasks: tasksByAbility });
});

router.post('/complete', auth, async (req, res) => {
  const { taskId } = req.body;
  if (!taskId) return res.status(400).json({ message: 'Task id is required' });

  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const abilityTasks = tasksByAbility[user.hero.ability] || [];
    const task = abilityTasks.find((item) => item.id === taskId);
    if (!task) return res.status(404).json({ message: 'Task not found for ability' });

    user.hero.xp += task.xp;
    const threshold = xpThreshold(user.hero.level);
    let leveled = false;
    while (user.hero.xp >= xpThreshold(user.hero.level)) {
      user.hero.xp -= xpThreshold(user.hero.level);
      user.hero.level += 1;
      leveled = true;
    }

    user.history.unshift({ task: task.title, ability: user.hero.ability, xp: task.xp });
    if (user.history.length > 20) user.history.pop();
    if (leveled) {
      user.achievements.push(`Level ${user.hero.level} reached`);
    }

    await user.save();
    res.json({ hero: user.hero, achievements: user.achievements, history: user.history });
  } catch (error) {
    res.status(500).json({ message: 'Could not complete task' });
  }
});

module.exports = router;
