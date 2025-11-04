import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/userModel.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log(err));

const showUsers = async () => {
  try {
    const users = await User.find({});
    console.table(users.map(u => ({
      Name: u.name,
      Email: u.email,
      Role: u.role,
      CreatedAt: u.createdAt.toISOString()
    })));
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

showUsers();
