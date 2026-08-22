const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    country: {
      type: String,
      required: true,
      trim: true,
    },
    region: {
      type: String,
      enum: ['India', 'International'],
      required: true,
    },
    category: {
      type: String,
      enum: ['Heritage', 'Beach', 'Mountain', 'Adventure', 'City', 'Nature', 'Island'],
      default: 'Heritage',
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 1,
      max: 5,
    },
    ranking: {
      type: Number,
      required: true,
    },
    reviewsCount: {
      type: Number,
      default: 120,
    },
    coverImage: {
      type: String,
      required: true,
    },
    images: [{ type: String }],
    description: {
      type: String,
      required: true,
    },
    highlights: [{ type: String }],
    bestTimeToVisit: {
      type: String,
      default: 'October to March',
    },
    budgetEstimatePerDay: {
      type: Number,
      default: 3500,
    },
    topActivities: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Destination', destinationSchema);
