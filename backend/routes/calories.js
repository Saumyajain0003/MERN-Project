const express = require('express');
const router = express.Router();
const caloriesController = require('../controllers/caloriescontroller');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, caloriesController.addCalories);
router.get('/', protect, caloriesController.getCalories);
router.put('/:id', protect, caloriesController.updateCalories);
router.delete('/:id', protect, caloriesController.deleteCalories);

module.exports = router;
