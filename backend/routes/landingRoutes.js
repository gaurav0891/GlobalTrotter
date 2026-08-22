const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getLandingData } = require('../controllers/landingController');

router.get('/', protect, getLandingData);

module.exports = router;
