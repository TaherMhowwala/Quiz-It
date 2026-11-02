const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const app = express();
app.use(express.json({ limit: '1mb' }));

const defaultOrigins = ['http://localhost:5173', 'http://localhost:5174'];
const configuredOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const allowedOrigins = [...new Set([...defaultOrigins, ...configuredOrigins])];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Origin not allowed by CORS'));
  },
  credentials: true,
}));

const URL = process.env.MONGODB_URL;
if (URL) {
  mongoose.connect(`${URL}/UserDetails`)
    .then(() => console.log('MongoDB connected'))
    .catch((error) => console.error('Failed to connect MongoDB:', error.message));
} else {
  console.warn('MONGODB_URL is not configured. User accounts and saved results will be unavailable.');
}

app.get('/', (_req, res) => {
  res.send('Backend is running!');
});

app.use('/user', require('./routes/auth'));
app.use('/results', require('./routes/results'));
app.use('/quiz', require('./routes/quiz'));

app.use((error, _req, res, _next) => {
  console.error('Backend request error:', error.message);
  res.status(500).json({ message: 'An unexpected backend error occurred.' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  if (typeof fetch !== 'function') {
    console.error('This server requires Node.js 18 or newer because it uses the built-in fetch API.');
  }
});
