import Project from "../models/Project.js";
import { sampleProjects } from "../data/sampleProjects.js";

export const getProjects = async (_req, res, next) => {
  try {
    if (Project.db.readyState !== 1) {
      return res.status(200).json({ projects: sampleProjects, source: "fallback" });
    }

    const projects = await Project.find({}).sort({ order: 1, createdAt: -1 });
    res.status(200).json({ projects });
  } catch (error) {
    next(error);
  }
};
