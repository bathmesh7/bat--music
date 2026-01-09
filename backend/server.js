const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
const musicRoutes = require('./routes/music');
const emotionRoutes = require('./routes/emotion');

app.use('/api/auth', authRoutes);
app.use('/api/music', musicRoutes);
app.use('/api/emotion', emotionRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Emotion Music Recommender API is running! 🎵' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
