import Project from '../models/Project.js';

export const listProjects = async (req, res) => {
  const { search = '', category, technology, page = 1, limit = 6, featured } = req.query;
  const query = {};
  if (search) query.$text = { $search: search };
  if (category) query.category = category;
  if (technology) query.technologies = technology;
  if (featured !== undefined) query.featured = featured === 'true';

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Project.find(query).sort({ featured: -1, date: -1 }).skip(skip).limit(Number(limit)),
    Project.countDocuments(query)
  ]);

  res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) || 1 });
};

export const createProject = async (req, res) => res.status(201).json(await Project.create(req.body));
export const updateProject = async (req, res) =>
  res.json(await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }));
export const deleteProject = async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json({ message: 'Project deleted' });
};
