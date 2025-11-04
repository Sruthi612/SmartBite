import express from 'express';
import { createFood } from '../controllers/foodController.js';

const router = express.Router();

// POST route
router.post('/', createFood);

export default router;
