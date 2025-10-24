const asyncHandler = require('express-async-handler');
const Workout = require('../models/Workout');

// @desc    Add a new workout
// @route   POST /api/workouts
// @access  Private
exports.addWorkout = asyncHandler(async (req, res) => {
  const { date, type, duration, caloriesBurned, notes } = req.body;
  const workout = await Workout.create({
    user: req.user._id || req.user.id,
    date: date || Date.now(),
    type,
    duration,
    caloriesBurned,
    notes
  });
  res.status(201).json(workout);
});

// @desc    Get all workouts for logged-in user
// @route   GET /api/workouts
// @access  Private
exports.getWorkouts = asyncHandler(async (req, res) => {
  const workouts = await Workout.find({ user: req.user._id || req.user.id }).sort({ date: -1 });
  res.json(workouts);
});

// @desc    Update a workout
// @route   PUT /api/workouts/:id
// @access  Private
exports.updateWorkout = asyncHandler(async (req, res) => {
  const workout = await Workout.findById(req.params.id);
  if (!workout) {
    res.status(404);
    throw new Error('Workout not found');
  }
  if (workout.user.toString() !== (req.user._id || req.user.id).toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  const updated = await Workout.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// @desc    Delete a workout
// @route   DELETE /api/workouts/:id
// @access  Private
exports.deleteWorkout = asyncHandler(async (req, res) => {
  const workout = await Workout.findById(req.params.id);
  if (!workout) {
    res.status(404);
    throw new Error('Workout not found');
  }
  if (workout.user.toString() !== (req.user._id || req.user.id).toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  await workout.remove();
  res.json({ message: 'Workout removed' });
});
