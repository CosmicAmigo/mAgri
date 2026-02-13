const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function req(path, options = {}) {
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (!res.ok) throw new Error((await res.json()).message || 'Request failed');
  return res.json();
}

export const api = {
  login: (data) => req('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  register: (data) => req('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  guides: (q) => req(`/guides${q ? `?q=${q}` : ''}`),
  weather: (lat, lon) => req(`/weather/forecast?lat=${lat}&lon=${lon}`),
  pests: (lat, lon) => req(`/weather/pest-alerts?lat=${lat}&lon=${lon}`),
  market: (region) => req(`/market/prices${region ? `?region=${region}` : ''}`),
  scan: (imageName) => req('/scanner/analyze', { method: 'POST', body: JSON.stringify({ imageName }) }),
  scans: () => req('/scanner/history'),
  createPost: (data) => req('/community/posts', { method: 'POST', body: JSON.stringify(data) }),
  posts: () => req('/community/posts'),
  likePost: (id) => req(`/community/posts/${id}/like`, { method: 'POST' }),
  commentPost: (id, text) => req(`/community/posts/${id}/comment`, { method: 'POST', body: JSON.stringify({ text }) }),
  planner: (data) => req('/planner/forecast', { method: 'POST', body: JSON.stringify(data) }),
  notifications: () => req('/notifications')
};
