import Profile from '../models/Profile.js';

export const getProfile = async (_req, res) => {
  const profile = await Profile.findOne().lean();
  res.json(profile || null);
};

export const updateProfile = async (req, res) => {
  const profile = await Profile.findOneAndUpdate({}, req.body, { new: true, upsert: true, runValidators: true });
  res.json(profile);
};
