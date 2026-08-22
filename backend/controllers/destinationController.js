const Destination = require('../models/Destination');

// @desc    Get all destinations with ranking, region & category filter, and search
// @route   GET /api/destinations
// @access  Public / Private
const getDestinations = async (req, res, next) => {
  try {
    const { region, category, search, limit = 50, sortBy = 'ranking' } = req.query;

    const filter = {};
    if (region && region !== 'All') filter.region = region;
    if (category && category !== 'All') filter.category = category;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { country: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { highlights: { $elemMatch: { $regex: search, $options: 'i' } } },
        { topActivities: { $elemMatch: { $regex: search, $options: 'i' } } },
      ];
    }

    const sortOption = sortBy === 'rating' ? { rating: -1 } : { ranking: 1 };

    const destinations = await Destination.find(filter)
      .sort(sortOption)
      .limit(Number(limit));

    res.json({
      success: true,
      count: destinations.length,
      destinations,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get top regional selections (ranked #1..#10)
// @route   GET /api/destinations/top-regional
// @access  Public / Private
const getTopRegionalSelections = async (req, res, next) => {
  try {
    const topIndia = await Destination.find({ region: 'India' })
      .sort({ ranking: 1 })
      .limit(8);

    const topInternational = await Destination.find({ region: 'International' })
      .sort({ ranking: 1 })
      .limit(8);

    const topOverall = await Destination.find({})
      .sort({ ranking: 1 })
      .limit(10);

    res.json({
      success: true,
      topOverall,
      topIndia,
      topInternational,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single destination details by ID
// @route   GET /api/destinations/:id
// @access  Public / Private
const getDestinationById = async (req, res, next) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found' });
    }
    res.json({ success: true, destination });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDestinations, getTopRegionalSelections, getDestinationById };
