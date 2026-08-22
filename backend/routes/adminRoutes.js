const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { getAllUsers, getPopularCities, getPopularActivities, getAnalytics } = require('../controllers/adminController');

router.get('/users', protect, adminOnly, getAllUsers);
router.get('/popular-cities', protect, adminOnly, getPopularCities);
router.get('/popular-activities', protect, adminOnly, getPopularActivities);
router.get('/analytics', protect, adminOnly, getAnalytics);

module.exports = router;
