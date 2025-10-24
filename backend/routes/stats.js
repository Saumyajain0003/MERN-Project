const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statscontroller');
const { protect } = require('../middleware/authMiddleware');

// Default route returns daily stats
router.get('/', protect, statsController.getDailyStats);
router.get('/daily', protect, statsController.getDailyStats);
router.get('/weekly', protect, statsController.getWeeklyStats);
router.get('/monthly', protect, statsController.getMonthlyStats);

module.exports = router;
