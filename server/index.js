import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import connectToDB from './config/db.js';
import { requireAuth } from '@clerk/express';
import dotenv from 'dotenv';
//import { seedDB } from './seedAchievements.js';

// Import controllers directly
import mealRouter from './router/mealRoutes.js';
import calorieDataRouter from './routes/calorieData.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json()); // Add this to parse JSON bodies

// DEBUG: Log all incoming requests
app.use((req, res, next) => {
  console.log(`🔍 ${req.method} ${req.originalUrl}`);
  next();
});

// Test routes
app.get('/api/test', (req, res) => {
  res.json({ message: "Direct API route works!" });
});

// Connect to database
connectToDB();

// Add your routers
app.use('/api/meals', mealRouter);
app.use('/api/calorie-data', calorieDataRouter); // Add this line

const PORT = process.env.PORT || 1700;

mongoose.connection.once('open', async () => {
  console.log('✅ Connected to MongoDB');
  try {
    // await seedDB(); // Uncomment if you need to seed
    console.log('✅ Database ready');
  } catch (error) {
    console.log('⚠️ Seed error:', error.message);
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});