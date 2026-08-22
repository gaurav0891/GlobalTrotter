const Trip = require('../models/Trip');

// @desc    Get all trips of logged-in user
// @route   GET /api/trips
// @access  Private
const getMyTrips = async (req, res, next) => {
  try {
    const { status, search, sortBy = 'startDate', order = 'asc' } = req.query;

    const filter = { user: req.user._id };
    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { place: { $regex: search, $options: 'i' } },
      ];
    }

    const sortOrder = order === 'desc' ? -1 : 1;
    const trips = await Trip.find(filter).sort({ [sortBy]: sortOrder });

    res.json({ success: true, count: trips.length, trips });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single trip by ID
// @route   GET /api/trips/:id
// @access  Private
const getTripById = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id).populate('user', 'firstName lastName username profilePhoto');

    if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });
    if (trip.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to view this trip' });
    }

    res.json({ success: true, trip });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new trip
// @route   POST /api/trips
// @access  Private
const createTrip = async (req, res, next) => {
  try {
    const { title, place, country, startDate, endDate, sections, notes, isPreplanned, totalBudget } = req.body;

    const trip = await Trip.create({
      user: req.user._id,
      title,
      place,
      country,
      startDate,
      endDate,
      sections: sections || [],
      notes,
      isPreplanned: isPreplanned || false,
      totalBudget: totalBudget || 0,
    });

    res.status(201).json({ success: true, trip });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a trip
// @route   PUT /api/trips/:id
// @access  Private
const updateTrip = async (req, res, next) => {
  try {
    let trip = await Trip.findById(req.params.id);
    if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });
    if (trip.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    trip = await Trip.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({ success: true, trip });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a trip
// @route   DELETE /api/trips/:id
// @access  Private
const deleteTrip = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });
    if (trip.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await trip.deleteOne();
    res.json({ success: true, message: 'Trip deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Add a section to an existing trip's itinerary
// @route   POST /api/trips/:id/sections
// @access  Private
const addSection = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });
    if (trip.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    trip.sections.push(req.body);
    await trip.save();

    res.status(201).json({ success: true, trip });
  } catch (error) {
    next(error);
  }
};

// @desc    Get trips for calendar view (with date ranges)
// @route   GET /api/trips/calendar
// @access  Private
const getCalendarTrips = async (req, res, next) => {
  try {
    const { month, year } = req.query;

    const startOfMonth = new Date(year || new Date().getFullYear(), (month || new Date().getMonth() + 1) - 1, 1);
    const endOfMonth = new Date(year || new Date().getFullYear(), month || new Date().getMonth() + 1, 0, 23, 59, 59);

    const trips = await Trip.find({
      user: req.user._id,
      $or: [
        { startDate: { $lte: endOfMonth }, endDate: { $gte: startOfMonth } },
      ],
    }).select('title place startDate endDate status coverImage');

    res.json({ success: true, trips });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMyTrips, getTripById, createTrip, updateTrip, deleteTrip, addSection, getCalendarTrips };
