const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getMyTrips,
  getTripById,
  createTrip,
  updateTrip,
  deleteTrip,
  addSection,
  getCalendarTrips,
} = require('../controllers/tripController');

router.get('/calendar', protect, getCalendarTrips);
router.route('/').get(protect, getMyTrips).post(protect, createTrip);
router.route('/:id').get(protect, getTripById).put(protect, updateTrip).delete(protect, deleteTrip);
router.post('/:id/sections', protect, addSection);

module.exports = router;
