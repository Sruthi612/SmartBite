import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import foodRoutes from './routes/foodRoutes.js';

dotenv.config();

const app = express();

// Middleware to handle JSON
app.use(cors());
app.use(express.json()); // Important for POST requests

// Routes
app.use('/api/foods', foodRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
