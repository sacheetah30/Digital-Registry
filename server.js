const express = require('express');
const session = require('express-session');
const path = require('path');
const db = require('./database/database');

const app = express();
const PORT = process.env.PORT || 3000; // Default to 3000 for local dev

// Middleware - FIXED ORDER
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: 'nepal-registry-secret-2026', // Nepal secret
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}));

// ✅ CRITICAL: Serve YOUR edited HTML files FIRST
app.use(express.static('public', { 
  index: 'index.html', // Serve index.html on /
  setHeaders: (res, path) => {
    if (path.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
  }
}));

// ✅ Serve index.html for root route (your Nepal edits!)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'Healthy - Nepal Registry' });
});

// API Routes (AFTER static files)
app.use('/api', require('./routes/api'));
app.use('/auth', require('./routes/auth'));
app.use('/certificates', require('./routes/certificates'));

// 404 for unmatched routes
app.use('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Nepal Registry running on port ${PORT}`);
  console.log(` http://localhost:${PORT}`);
 
});
