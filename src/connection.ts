import mongoose from "mongoose";
const mongoDB = mongoose

export const connectMongoDB = async (url: string) => {
  try {
    await mongoDB.connect(url);
    console.log("Database connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
};