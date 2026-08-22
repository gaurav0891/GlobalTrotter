const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Route imports
const authRoutes = require('./routes/authRoutes');
const landingRoutes = require('./routes/landingRoutes');
const tripRoutes = require('./routes/tripRoutes');
const userRoutes = require('./routes/userRoutes');
const communityRoutes = require('./routes/communityRoutes');
const adminRoutes = require('./routes/adminRoutes');
const destinationRoutes = require('./routes/destinationRoutes');

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ─── Routes ────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);         // Login / Register
app.use('/api/landing', landingRoutes);   // Main landing page data
app.use('/api/trips', tripRoutes);        // Trip CRUD + itinerary + calendar
app.use('/api/users', userRoutes);        // User profile
app.use('/api/community', communityRoutes); // Community feed
app.use('/api/admin', adminRoutes);       // Admin panel
app.use('/api/destinations', destinationRoutes); // Destinations catalog

// Health check
app.get('/', (req, res) => {
  res.json({ success: true, message: '🌍 GlobalTrotter API is running' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// Central error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 GlobalTrotter server running on http://localhost:${PORT}`);
});
