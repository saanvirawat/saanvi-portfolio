import mongoose from "mongoose";
import dns from "node:dns";

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.warn("MONGODB_URI is not set. Running API in no-database fallback mode.");
    return false;
  }

  dns.setServers(["8.8.8.8", "1.1.1.1"]);
  mongoose.set("strictQuery", true);
  await mongoose.connect(uri);
  console.log("MongoDB connected");
  return true;
};

export default connectDB;
