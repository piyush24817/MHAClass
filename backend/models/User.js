const mongoose = require('mongoose');

const heroSchema = new mongoose.Schema({
  name: { type: String, required: true },
  ability: { type: String, required: true, enum: ['Strength', 'Speed', 'Intelligence'] },
  level: { type: Number, default: 1 },
  xp: { type: Number, default: 0 },
});

const historySchema = new mongoose.Schema({
  task: String,
  ability: String,
  xp: Number,
  completedAt: { type: Date, default: Date.now },
});

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  hero: { type: heroSchema, required: true },
  achievements: [{ type: String }],
  history: [historySchema],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', userSchema);
