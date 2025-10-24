const asyncHandler = require('express-async-handler');
const Sleep = require('../models/Sleep');

// @desc Add sleep record
// @route POST /api/sleep
// @access Private
exports.addSleep = asyncHandler(async (req, res) => {
  const { date, duration, notes } = req.body;
  const record = await Sleep.create({
    user: req.user._id || req.user.id,
    date: date || Date.now(),
    duration,
    notes
  });
  res.status(201).json(record);
});

// @desc Get sleep records
// @route GET /api/sleep
// @access Private
exports.getSleepData = asyncHandler(async (req, res) => {
  const records = await Sleep.find({ user: req.user._id || req.user.id }).sort({ date: -1 });
  res.json(records);
});

// @desc Update sleep record
// @route PUT /api/sleep/:id
// @access Private
exports.updateSleep = asyncHandler(async (req, res) => {
  const rec = await Sleep.findById(req.params.id);
  if (!rec) {
    res.status(404);
    throw new Error('Record not found');
  }
  if (rec.user.toString() !== (req.user._id || req.user.id).toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }
  const updated = await Sleep.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// @desc Delete sleep record
// @route DELETE /api/sleep/:id
// @access Private
exports.deleteSleep = asyncHandler(async (req, res) => {
  const rec = await Sleep.findById(req.params.id);
  if (!rec) {
    res.status(404);
    throw new Error('Record not found');
  }
  if (rec.user.toString() !== (req.user._id || req.user.id).toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }
  await rec.remove();
  res.json({ message: 'Record removed' });
});
