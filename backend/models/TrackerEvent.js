const mongoose = require('mongoose');

const trackerEventSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  timestamp: { type: Date, default: Date.now },
  type: { type: String, required: true },
  data: { type: Object, required: true },
});

module.exports = mongoose.model('TrackerEvent', trackerEventSchema);
