const express = require('express');
const router = express.Router();
const workoutsController = require('../controllers/workoutscontroller');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, workoutsController.addWorkout);
router.get('/', protect, workoutsController.getWorkouts);
router.put('/:id', protect, workoutsController.updateWorkout);
router.delete('/:id', protect, workoutsController.deleteWorkout);

module.exports = router;
