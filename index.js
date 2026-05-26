const express = require('express');
const productRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// MIDDLEWARE
// ==========================================

// 1. Core Requirement: Parse incoming JSON payloads
app.use(express.json());

// 2. Core Requirement: Custom Middleware (Request Logger)
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} request to ${req.url}`);
  next(); // Pass control to the next middleware/route handler
};
app.use(requestLogger);

// ==========================================
// ROUTES
// ==========================================

// Stretch Goal: Move routes into a separate file
app.use('/products', productRoutes);

// ==========================================
// ERROR HANDLING
// ==========================================

// Handle 404 for unknown routes
app.use((req, res, next) => {
  res.status(404).json({ error: 'Route not found' });
});

// Core Requirement: Error handling middleware at the end of the chain
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong on the server!' });
});

// ==========================================
// START SERVER
// ==========================================
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Tip: Use node --watch index.js to auto-reload on changes.');
});