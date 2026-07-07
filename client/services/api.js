export const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000/api';
export const API_ORIGIN = API_URL.replace(/\/api\/?$/, '');

const request = async (path, options = {}) => {
  const token = localStorage.getItem('portfolioToken');
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
};

export const api = {
  login: (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  getProfile: () => request('/profile'),
  updateProfile: (body) => request('/profile', { method: 'PUT', body: JSON.stringify(body) }),
  getProjects: (params = '') => request(`/projects${params}`),
  createProject: (body) => request('/projects', { method: 'POST', body: JSON.stringify(body) }),
  updateProject: (id, body) => request(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteProject: (id) => request(`/projects/${id}`, { method: 'DELETE' }),
  getSkills: () => request('/skills'),
  createSkill: (body) => request('/skills', { method: 'POST', body: JSON.stringify(body) }),
  updateSkill: (id, body) => request(`/skills/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteSkill: (id) => request(`/skills/${id}`, { method: 'DELETE' }),
  getMessages: () => request('/messages'),
  sendMessage: (body) => request('/messages', { method: 'POST', body: JSON.stringify(body) }),
  readMessage: (id) => request(`/messages/${id}/read`, { method: 'PATCH' }),
  deleteMessage: (id) => request(`/messages/${id}`, { method: 'DELETE' }),
  getSettings: () => request('/settings'),
  updateSettings: (body) => request('/settings', { method: 'PUT', body: JSON.stringify(body) }),
  getResume: () => request('/resume'),
  uploadImage: async (file) => {
    const token = localStorage.getItem('portfolioToken');
    const formData = new FormData();
    formData.append('image', file);
    const response = await fetch(`${API_URL}/uploads`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || 'Upload failed');
    return data;
  }
};
