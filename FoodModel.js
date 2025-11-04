// models/foodModel.js
import mongoose from "mongoose";

const foodSchema = mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
});

const Food = mongoose.model("Food", foodSchema);

export default Food;
