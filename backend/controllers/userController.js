const User = require('../models/User');
const Trip = require('../models/Trip');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    const preplannedTrips = await Trip.find({ user: req.user._id, isPreplanned: true })
      .sort({ startDate: 1 })
      .select('title place country startDate endDate coverImage status');

    const previousTrips = await Trip.find({ user: req.user._id, status: 'completed' })
      .sort({ endDate: -1 })
      .limit(6)
      .select('title place country startDate endDate coverImage status');

    res.json({
      success: true,
      user,
      preplannedTrips,
      previousTrips,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res, next) => {
  try {
    const { firstName, lastName, phoneNumber, city, country, additionalInfo } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { firstName, lastName, phoneNumber, city, country, additionalInfo },
      { new: true, runValidators: true }
    );

    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

// @desc    Update profile photo
// @route   PUT /api/users/profile/photo
// @access  Private
const updateProfilePhoto = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { profilePhoto: `/uploads/${req.file.filename}` },
      { new: true }
    );

    res.json({ success: true, profilePhoto: user.profilePhoto });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProfile, updateProfile, updateProfilePhoto };
