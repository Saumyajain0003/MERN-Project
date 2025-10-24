const mongoose = require('mongoose');

const caloriesSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  amount: { type: Number, required: true },
  notes: { type: String }
});

module.exports = mongoose.model('Calories', caloriesSchema);
