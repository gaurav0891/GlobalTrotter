const User = require('../models/User');
const Trip = require('../models/Trip');

// @desc    Get all users (admin)
// @route   GET /api/admin/users
// @access  Admin
const getAllUsers = async (req, res, next) => {
  try {
    const { search } = req.query;
    const filter = {};
    if (search) {
      filter.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { username: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }
    const users = await User.find(filter).select('-password');
    res.json({ success: true, count: users.length, users });
  } catch (error) {
    next(error);
  }
};

// @desc    Get popular cities
// @route   GET /api/admin/popular-cities
// @access  Admin
const getPopularCities = async (req, res, next) => {
  try {
    const cities = await Trip.aggregate([
      { $group: { _id: '$place', count: { $sum: 1 }, country: { $first: '$country' } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      { $project: { city: '$_id', country: 1, tripCount: '$count', _id: 0 } },
    ]);
    res.json({ success: true, cities });
  } catch (error) {
    next(error);
  }
};

// @desc    Get popular activities
// @route   GET /api/admin/popular-activities
// @access  Admin
const getPopularActivities = async (req, res, next) => {
  try {
    const activities = await Trip.aggregate([
      { $unwind: '$sections' },
      { $unwind: '$sections.days' },
      { $unwind: '$sections.days.activities' },
      { $group: { _id: '$sections.days.activities.name', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      { $project: { activity: '$_id', count: 1, _id: 0 } },
    ]);
    res.json({ success: true, activities });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user trends & analytics
// @route   GET /api/admin/analytics
// @access  Admin
const getAnalytics = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalTrips = await Trip.countDocuments();
    const tripsByStatus = await Trip.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
    const tripsPerMonth = await Trip.aggregate([
      {
        $group: {
          _id: { year: { $year: '$startDate' }, month: { $month: '$startDate' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 12 },
    ]);

    res.json({
      success: true,
      analytics: {
        totalUsers,
        totalTrips,
        tripsByStatus,
        tripsPerMonth,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllUsers, getPopularCities, getPopularActivities, getAnalytics };
