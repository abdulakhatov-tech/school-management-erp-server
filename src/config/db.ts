import mongoose from "mongoose";
import config from "./env";

export const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(`${config.MONGO_URI}/db`);
    console.log("MongoDB connected.");
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1); // Exit on database connection failure
  }
};
