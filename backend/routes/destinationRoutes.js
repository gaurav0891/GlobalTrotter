const express = require('express');
const router = express.Router();
const {
  getDestinations,
  getTopRegionalSelections,
  getDestinationById,
} = require('../controllers/destinationController');

router.get('/', getDestinations);
router.get('/top-regional', getTopRegionalSelections);
router.get('/:id', getDestinationById);

module.exports = router;
