import "dotenv/config";
import mongoose from "mongoose";

const { MONGO_URL } = process.env;

export const connectDb = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("Conexão com o banco realizada!");
  } catch (error) {
    console.log("Conexão com o banco não realizada!", error);
  }
};
