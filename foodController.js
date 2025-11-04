import Food from '../models/FoodModel.js';

// POST a new food
export const createFood = async (req, res) => {
  const { name, description, price, category } = req.body;

  const newFood = new Food({ name, description, price, category });

  try {
    const savedFood = await newFood.save();
    res.status(201).json(savedFood); // Return the created document
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
