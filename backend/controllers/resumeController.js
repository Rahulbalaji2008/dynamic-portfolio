import Profile from '../models/Profile.js';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';

export const getResumeData = async (_req, res) => {
  const [profile, projects, skills] = await Promise.all([
    Profile.findOne().lean(),
    Project.find().sort({ featured: -1, date: -1, createdAt: -1 }).lean(),
    Skill.find().sort({ category: 1, percentage: -1 }).lean()
  ]);

  res.json({ profile, projects, skills });
};
