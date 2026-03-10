// Express server entry point for IT consultancy CMS
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const connectDB = require('./config/database');
const { apiLimiter } = require('./middleware/validation');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));
app.use(morgan('dev'));
app.use('/api/', apiLimiter);

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/pages', require('./routes/pages'));
app.use('/api/services', require('./routes/services'));
app.use('/api/bootcamps', require('./routes/bootcamps'));
app.use('/api/blog', require('./routes/blog'));
app.use('/api/upload', require('./routes/upload'));
app.use('/api', require('./routes/content'));

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Elite 247 IT Consultancy CMS API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      pages: '/api/pages',
      services: '/api/services',
      bootcamps: '/api/bootcamps',
      blog: '/api/blog',
      team: '/api/team',
      testimonials: '/api/testimonials',
      contact: '/api/contact',
      applications: '/api/bootcamp-applications',
      upload: '/api/upload'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

// Export app for testing
module.exports = app;

// Start server if run directly
if (require.main === module) {
  const PORT = process.env.PORT || 4000;
  
  // Connect to MongoDB before starting server
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
      console.log(`📡 API available at http://localhost:${PORT}/api`);
    });
  }).catch((err) => {
    console.error('Failed to connect to database:', err);
    process.exit(1);
  });
}
