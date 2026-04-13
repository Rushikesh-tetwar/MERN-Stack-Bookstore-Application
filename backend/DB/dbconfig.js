import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connectDB = async (req, res) => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("DB connected successfully");
  } catch (err) {
    console.error("DB connection error");
  }
};

export default connectDB;
