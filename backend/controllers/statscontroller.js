const asyncHandler = require('express-async-handler');
const Workout = require('../models/Workout');
const Calories = require('../models/Calories');
const Sleep = require('../models/Sleep');

// helper to format date key YYYY-MM-DD
function dayKey(d) {
  const dt = new Date(d);
  return dt.toISOString().slice(0, 10);
}

// @desc daily stats (last N days)
// @route GET /api/stats/daily?n=7
// @access Private
exports.getDailyStats = asyncHandler(async (req, res) => {
  const n = parseInt(req.query.n) || 7;
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - (n - 1));

  const userId = req.user._id || req.user.id;

  const [workouts, calories, sleep] = await Promise.all([
    Workout.find({ user: userId, date: { $gte: start, $lte: end } }).lean(),
    Calories.find({ user: userId, date: { $gte: start, $lte: end } }).lean(),
    Sleep.find({ user: userId, date: { $gte: start, $lte: end } }).lean(),
  ]);

  // build day keys
  const labels = [];
  for (let i = 0; i < n; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    labels.push(dayKey(d));
  }

  const workoutMap = {};
  labels.forEach(l => (workoutMap[l] = 0));
  workouts.forEach(w => {
    const k = dayKey(w.date);
    workoutMap[k] = (workoutMap[k] || 0) + (w.duration || 0);
  });

  const calorieMap = {};
  labels.forEach(l => (calorieMap[l] = 0));
  calories.forEach(c => {
    const k = dayKey(c.date);
    calorieMap[k] = (calorieMap[k] || 0) + (c.amount || 0);
  });

  const sleepMap = {};
  labels.forEach(l => (sleepMap[l] = 0));
  const sleepCount = {};
  sleep.forEach(s => {
    const k = dayKey(s.date);
    sleepMap[k] = (sleepMap[k] || 0) + (s.duration || 0);
    sleepCount[k] = (sleepCount[k] || 0) + 1;
  });

  // average sleep per day (if multiple records)
  const sleepAvg = labels.map(l => (sleepCount[l] ? sleepMap[l] / sleepCount[l] : 0));

  res.json({
    labels,
    workouts: labels.map(l => workoutMap[l] || 0),
    calories: labels.map(l => calorieMap[l] || 0),
    sleep: sleepAvg,
  });
});

// @desc weekly stats (last M weeks)
// @route GET /api/stats/weekly?m=4
// @access Private
exports.getWeeklyStats = asyncHandler(async (req, res) => {
  const m = parseInt(req.query.m) || 4;
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - (m * 7 - 1));
  const userId = req.user._id || req.user.id;

  const [workouts, calories, sleep] = await Promise.all([
    Workout.find({ user: userId, date: { $gte: start, $lte: end } }).lean(),
    Calories.find({ user: userId, date: { $gte: start, $lte: end } }).lean(),
    Sleep.find({ user: userId, date: { $gte: start, $lte: end } }).lean(),
  ]);

  const labels = [];
  const now = new Date(start);
  for (let i = 0; i < m; i++) {
    const weekStart = new Date(now);
    weekStart.setDate(weekStart.getDate() + i * 7);
    const label = dayKey(weekStart) + ' to ' + dayKey(new Date(weekStart.getTime() + 6 * 24 * 3600 * 1000));
    labels.push(label);
  }

  const workoutSums = new Array(m).fill(0);
  const calorieSums = new Array(m).fill(0);
  const sleepSums = new Array(m).fill(0);
  const sleepCounts = new Array(m).fill(0);

  const indexForDate = (d) => Math.floor((new Date(d) - start) / (7 * 24 * 3600 * 1000));

  workouts.forEach(w => {
    const idx = indexForDate(w.date);
    if (idx >= 0 && idx < m) workoutSums[idx] += (w.duration || 0);
  });
  calories.forEach(c => {
    const idx = indexForDate(c.date);
    if (idx >= 0 && idx < m) calorieSums[idx] += (c.amount || 0);
  });
  sleep.forEach(s => {
    const idx = indexForDate(s.date);
    if (idx >= 0 && idx < m) {
      sleepSums[idx] += (s.duration || 0);
      sleepCounts[idx] += 1;
    }
  });

  const sleepAvg = sleepSums.map((sum, i) => (sleepCounts[i] ? sum / sleepCounts[i] : 0));

  res.json({ labels, workouts: workoutSums, calories: calorieSums, sleep: sleepAvg });
});

// @desc monthly stats (last k months)
// @route GET /api/stats/monthly?k=6
// @access Private
exports.getMonthlyStats = asyncHandler(async (req, res) => {
  const k = parseInt(req.query.k) || 6;
  const end = new Date();
  const start = new Date(end.getFullYear(), end.getMonth() - (k - 1), 1);
  const userId = req.user._id || req.user.id;

  const [workouts, calories, sleep] = await Promise.all([
    Workout.find({ user: userId, date: { $gte: start, $lte: end } }).lean(),
    Calories.find({ user: userId, date: { $gte: start, $lte: end } }).lean(),
    Sleep.find({ user: userId, date: { $gte: start, $lte: end } }).lean(),
  ]);

  const labels = [];
  const months = [];
  for (let i = 0; i < k; i++) {
    const d = new Date(start.getFullYear(), start.getMonth() + i, 1);
    labels.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
    months.push({ year: d.getFullYear(), month: d.getMonth() });
  }

  const workoutSums = new Array(k).fill(0);
  const calorieSums = new Array(k).fill(0);
  const sleepSums = new Array(k).fill(0);
  const sleepCounts = new Array(k).fill(0);

  const indexForMonth = (d) => {
    const date = new Date(d);
    return months.findIndex(m => m.year === date.getFullYear() && m.month === date.getMonth());
  };

  workouts.forEach(w => {
    const idx = indexForMonth(w.date);
    if (idx >= 0) workoutSums[idx] += (w.duration || 0);
  });
  calories.forEach(c => {
    const idx = indexForMonth(c.date);
    if (idx >= 0) calorieSums[idx] += (c.amount || 0);
  });
  sleep.forEach(s => {
    const idx = indexForMonth(s.date);
    if (idx >= 0) {
      sleepSums[idx] += (s.duration || 0);
      sleepCounts[idx] += 1;
    }
  });

  const sleepAvg = sleepSums.map((sum, i) => (sleepCounts[i] ? sum / sleepCounts[i] : 0));

  res.json({ labels, workouts: workoutSums, calories: calorieSums, sleep: sleepAvg });
});
