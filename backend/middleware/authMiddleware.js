import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

export const protect = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return res.status(401).json({ message: 'Not authorized' });

  try {
    const decoded = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET || 'dev-secret-change-me');
    req.user = await Admin.findById(decoded.id).select('-password');
    if (!req.user) return res.status(401).json({ message: 'Admin account not found' });
    next();
  } catch {
    res.status(401).json({ message: 'Token invalid or expired' });
  }
};
