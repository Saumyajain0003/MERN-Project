const express = require('express');
const router = express.Router();
const sleepController = require('../controllers/sleepcontroller');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, sleepController.addSleep);
router.get('/', protect, sleepController.getSleepData);
router.put('/:id', protect, sleepController.updateSleep);
router.delete('/:id', protect, sleepController.deleteSleep);

module.exports = router;
