const mongoose = require('mongoose');

const sleepSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  duration: { type: Number, required: true }, // hours
  notes: { type: String }
});

module.exports = mongoose.model('Sleep', sleepSchema);
