const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const ApiError = require('./utils/apiError');
const errorHandler = require('./middleware/error.middleware');

// Routes mapping
const authRoutes = require('./modules/auth/auth.routes');
const userRoutes = require('./modules/user/user.routes');
const financeRoutes = require('./modules/finance/finance.routes');
const analyticsRoutes = require('./modules/analytics/analytics.routes');

const app = express();

// Security HTTP headers
app.use(helmet());

// Logging
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Enable CORS
app.use(cors());

// Parse JSON request body
app.use(express.json());

// Apply rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), 
  max: parseInt(process.env.RATE_LIMIT_MAX || '100'),
  message: 'Too many requests from this IP, please try again later'
});
app.use(limiter);

// Default Route
app.get('/', (req, res) => {
  res.send('Finance Dashboard API is running...');
});

// Use Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/finances', financeRoutes);
app.use('/api/v1/analytics', analyticsRoutes);

// Sent unhandled routes to API Error
app.use((req, res, next) => {
  next(new ApiError(404, 'Not found'));
});

// Error handling middleware
app.use(errorHandler);

module.exports = app;