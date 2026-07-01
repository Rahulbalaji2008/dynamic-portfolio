import Skill from '../models/Skill.js';

export const listSkills = async (_req, res) => res.json(await Skill.find().sort({ category: 1, percentage: -1 }));
export const createSkill = async (req, res) => res.status(201).json(await Skill.create(req.body));
export const updateSkill = async (req, res) =>
  res.json(await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }));
export const deleteSkill = async (req, res) => {
  await Skill.findByIdAndDelete(req.params.id);
  res.json({ message: 'Skill deleted' });
};
