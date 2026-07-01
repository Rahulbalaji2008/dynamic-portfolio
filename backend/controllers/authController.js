import Admin from '../models/Admin.js';
import { generateToken } from '../utils/token.js';

export const login = async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email }).select('+password');
  if (!admin || !(await admin.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  res.json({
    token: generateToken(admin._id),
    user: { id: admin._id, name: admin.name, email: admin.email, role: admin.role }
  });
};

export const me = (req, res) => res.json(req.user);
