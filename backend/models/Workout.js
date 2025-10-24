const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  type: { type: String },
  duration: { type: Number }, // minutes
  caloriesBurned: { type: Number },
  notes: { type: String }
});

module.exports = mongoose.model('Workout', workoutSchema);
