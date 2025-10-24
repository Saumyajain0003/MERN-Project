const express = require('express');
const mongoose = require('mongoose');
const connectDB = require('./backend/config/db');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

// If MONGO_URI isn't set, also try loading the backend/.env file (common layout)
if (!process.env.MONGO_URI) {
  const path = require('path');
  const altEnv = path.join(__dirname, 'backend', '.env');
  try {
    require('fs').accessSync(altEnv);
    require('dotenv').config({ path: altEnv });
    console.log('ℹ️ Loaded env from', altEnv);
  } catch (e) {
    // file doesn't exist or cannot be read; we'll handle missing MONGO_URI below
  }
}

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection (use connectDB helper)
connectDB();

// Routes (use backend route files)
app.use('/api/auth', require('./backend/routes/auth'));
app.use('/api/workouts', require('./backend/routes/workouts'));
app.use('/api/calories', require('./backend/routes/calories'));
app.use('/api/sleep', require('./backend/routes/sleep'));
app.use('/api/stats', require('./backend/routes/stats'));

// Error handler (should come after routes)
const { errorHandler } = require('./backend/middleware/errorMiddleware');
app.use(errorHandler);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal server error'
  });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});