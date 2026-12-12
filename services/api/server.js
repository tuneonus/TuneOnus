require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initDb } = require('./db');

// Initialize database
initDb();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
const allowedOrigins = ['https://tuneonus.com', 'https://www.tuneonus.com', 'http://localhost:3000'];

// Configure CORS for specific domains
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    // Also allow any localhost or local network IP for development
    if (!origin || origin.startsWith('http://localhost') || origin.startsWith('http://192.168.') || origin.startsWith('http://127.0.0.1') || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.warn(`Origin blocked by CORS: ${origin}`);
      callback(new Error('Not allowed by CORS'));
    }
  }
}));

app.use(express.json());

// Routes
const apiRoutes = require('./routes/api');

// Health endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// API Routes
app.use('/api', apiRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
