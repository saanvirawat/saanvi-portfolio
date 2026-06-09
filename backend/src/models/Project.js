import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    features: [{ type: String, required: true }],
    tech: [{ type: String, required: true }],
    imageLabel: { type: String, default: "Project Preview" },
    githubUrl: { type: String, default: "" },
    liveUrl: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
