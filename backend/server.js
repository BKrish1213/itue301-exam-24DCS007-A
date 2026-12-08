require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');
const registerNotificationListeners = require('./listeners/notificationListener');

const authRoutes = require('./routes/authRoutes');
const hubRoutes = require('./routes/hubRoutes');
const parcelRoutes = require('./routes/parcelRoutes');

const app = express();

// Register EventEmitter notification listeners
registerNotificationListeners();

// Global middleware (order: CORS -> JSON parser -> requestLogger)
app.use(cors());
app.use(express.json());
app.use(requestLogger);

// Health check
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({ success: true, status: 'ok', service: 'SwiftParcel API' });
});

// API v1 routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/hubs', hubRoutes);
app.use('/api/v1/parcels', parcelRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global error handler (registered last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`[SERVER] SwiftParcel API running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('[SERVER] Failed to start:', err.message);
    process.exit(1);
  });
