import dotenv from "dotenv";
import connectDB from "../src/config/db.js";
import { sampleProjects } from "../src/data/sampleProjects.js";
import Project from "../src/models/Project.js";

dotenv.config();

try {
  const connected = await connectDB();
  if (!connected) {
    console.log("Skipping seed because MongoDB is not configured");
    process.exit(0);
  }

  await Project.deleteMany({});
  await Project.insertMany(sampleProjects);
  console.log("Project seed data inserted");
  process.exit(0);
} catch (error) {
  console.error(error);
  process.exit(1);
}
