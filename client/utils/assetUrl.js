import { API_ORIGIN } from '../services/api.js';

export const assetUrl = (value) => {
  if (!value) return '';
  if (value.startsWith('/uploads/')) return `${API_ORIGIN}${value}`;
  if (value.startsWith('http://localhost:5000/uploads/') || value.startsWith('http://127.0.0.1:5000/uploads/')) {
    return `${API_ORIGIN}${new URL(value).pathname}`;
  }
  return value;
};
