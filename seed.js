import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/userModel.js";

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log(err));

// Sample users to insert
const users = [
  { name: "Alice", email: "alice@example.com", password: "123456" },
  { name: "Bob", email: "bob@example.com", password: "123456" },
  { name: "Charlie", email: "charlie@example.com", password: "123456" }
];

const insertUsers = async () => {
  try {
    await User.deleteMany(); // Optional: clears existing users
    const createdUsers = await User.insertMany(users);
    console.log("✅ Users inserted:");
    console.log(createdUsers);
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

insertUsers();
