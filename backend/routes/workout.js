const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  createWorkout,
  getMyWorkouts,
  getWorkoutById,
  updateWorkout,
  deleteWorkout,
  getProgressReport
} = require('../controllers/workoutController');

router.use(protect);

router.get('/report', getProgressReport);

// لیست و ایجاد
router.route('/')
  .post(createWorkout)
  .get(getMyWorkouts);

router.route('/:id')
  .get(getWorkoutById)
  .put(updateWorkout)
  .delete(deleteWorkout);

module.exports = router;