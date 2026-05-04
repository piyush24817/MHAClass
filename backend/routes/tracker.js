const express = require('express');
const auth = require('../middleware/auth');
const TrackerEvent = require('../models/TrackerEvent');

const router = express.Router();

router.post('/event', auth, async (req, res) => {
  try {
    const { timestamp, type, data } = req.body;
    if (!type || !data) {
      return res.status(400).json({ message: 'Tracker event must include type and data' });
    }

    const event = new TrackerEvent({
      user: req.user.id,
      timestamp: timestamp ? new Date(timestamp) : Date.now(),
      type,
      data,
    });

    await event.save();
    res.json({ ok: true, event });
  } catch (error) {
    console.error('Tracker event failed', error);
    res.status(500).json({ message: 'Could not save tracker event' });
  }
});

router.get('/recent', auth, async (req, res) => {
  try {
    const events = await TrackerEvent.find({ user: req.user.id })
      .sort({ timestamp: -1 })
      .limit(20)
      .lean();
    res.json({ events });
  } catch (error) {
    console.error('Fetching recent tracker events failed', error);
    res.status(500).json({ message: 'Could not load tracker history' });
  }
});

module.exports = router;
