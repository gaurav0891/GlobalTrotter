const mongoose = require('mongoose');

// A single activity/segment within a day
const activitySchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  expense: { type: Number, default: 0 },
  time: { type: String }, // e.g. "09:00 AM"
});

// A day grouping of activities
const daySchema = new mongoose.Schema({
  dayNumber: { type: Number, required: true },
  date: { type: Date },
  activities: [activitySchema],
});

// An itinerary section (Screen 5 — Build Itinerary)
const sectionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  dateRange: {
    start: { type: Date },
    end: { type: Date },
  },
  budget: { type: Number, default: 0 },
  days: [daySchema],
});

// Main Trip schema
const tripSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Trip title is required'],
      trim: true,
    },
    place: {
      type: String,
      required: [true, 'Destination place is required'],
      trim: true,
    },
    country: {
      type: String,
      trim: true,
    },
    coverImage: {
      type: String,
      default: null,
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required'],
    },
    status: {
      type: String,
      enum: ['upcoming', 'ongoing', 'completed'],
      default: 'upcoming',
    },
    isPreplanned: {
      type: Boolean,
      default: false,
    },
    totalBudget: {
      type: Number,
      default: 0,
    },
    sections: [sectionSchema],
    notes: {
      type: String,
    },
  },
  { timestamps: true }
);

// Auto-compute status based on dates before saving
tripSchema.pre('save', function (next) {
  const now = new Date();
  if (this.endDate < now) {
    this.status = 'completed';
  } else if (this.startDate <= now && this.endDate >= now) {
    this.status = 'ongoing';
  } else {
    this.status = 'upcoming';
  }
  next();
});

module.exports = mongoose.model('Trip', tripSchema);
