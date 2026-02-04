// backend/server.js
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected ✅'))
  .catch(err => {
    console.error('Error connecting to MongoDB:', err);
    process.exit(1);
  });



const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// 
const workoutRoutes = require('./routes/workout');
const exerciseRoutes = require('./routes/exercise');
app.use('/api/workouts', workoutRoutes);
app.use('/api/exercises',exerciseRoutes);
const { protect } = require('./middleware/auth');

app.get('/api/protected', protect, (req, res) => {
  res.json({
    message: 'این روت حفاظت‌شده است',
    user: req.user
  });
});

app.get('/', (req, res) => {
  res.json({ message: 'بک‌اند زنده است' });
});

app.listen(PORT, () => {
  console.log('سرور روی پورت ${PORT} اجرا می‌شود');
});