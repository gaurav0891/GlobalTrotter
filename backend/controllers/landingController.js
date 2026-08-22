const Trip = require('../models/Trip');

// @desc    Get main landing page data for logged-in user
// @route   GET /api/landing
// @access  Private
const getLandingData = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Top Regional Selections — most visited places across all users (aggregated)
    const topRegions = await Trip.aggregate([
      { $group: { _id: '$place', count: { $sum: 1 }, country: { $first: '$country' }, coverImage: { $first: '$coverImage' } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
      { $project: { place: '$_id', country: 1, count: 1, coverImage: 1, _id: 0 } },
    ]);

    // Previous (completed) trips of the user
    const previousTrips = await Trip.find({ user: userId, status: 'completed' })
      .sort({ endDate: -1 })
      .limit(3)
      .select('title place country startDate endDate coverImage status');

    // Upcoming trips of the user
    const upcomingTrips = await Trip.find({ user: userId, status: 'upcoming' })
      .sort({ startDate: 1 })
      .limit(3)
      .select('title place country startDate endDate coverImage status');

    // Ongoing trips of the user
    const ongoingTrips = await Trip.find({ user: userId, status: 'ongoing' })
      .sort({ startDate: 1 })
      .select('title place country startDate endDate coverImage status');

    res.json({
      success: true,
      data: {
        topRegions,
        previousTrips,
        upcomingTrips,
        ongoingTrips,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getLandingData };
