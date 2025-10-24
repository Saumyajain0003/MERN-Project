const asyncHandler = require('express-async-handler');
const Calories = require('../models/Calories');

// @desc Add calorie entry
// @route POST /api/calories
// @access Private
exports.addCalories = asyncHandler(async (req, res) => {
  const { date, amount, notes } = req.body;
  const entry = await Calories.create({
    user: req.user._id || req.user.id,
    date: date || Date.now(),
    amount,
    notes
  });
  res.status(201).json(entry);
});

// @desc Get calorie entries
// @route GET /api/calories
// @access Private
exports.getCalories = asyncHandler(async (req, res) => {
  const entries = await Calories.find({ user: req.user._id || req.user.id }).sort({ date: -1 });
  res.json(entries);
});

// @desc Update calorie entry
// @route PUT /api/calories/:id
// @access Private
exports.updateCalories = asyncHandler(async (req, res) => {
  const entry = await Calories.findById(req.params.id);
  if (!entry) {
    res.status(404);
    throw new Error('Entry not found');
  }
  if (entry.user.toString() !== (req.user._id || req.user.id).toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }
  const updated = await Calories.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// @desc Delete calorie entry
// @route DELETE /api/calories/:id
// @access Private
exports.deleteCalories = asyncHandler(async (req, res) => {
  const entry = await Calories.findById(req.params.id);
  if (!entry) {
    res.status(404);
    throw new Error('Entry not found');
  }
  if (entry.user.toString() !== (req.user._id || req.user.id).toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }
  await entry.remove();
  res.json({ message: 'Entry removed' });
});
