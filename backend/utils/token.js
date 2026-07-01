import jwt from 'jsonwebtoken';

export const generateToken = (id) =>
  jwt.sign({ id, role: 'admin' }, process.env.JWT_SECRET || 'dev-secret-change-me', {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
